///|
/// PromQL Static Linter & Offline Alerting Rule State-Machine Engine
/// (`promtool test rules` compatible Inactive -> Pending -> Firing simulation).

///|
#derive(Eq, Debug)
pub(all) enum LintSeverity {
  Info
  Warning
  Error
}

///|
#derive(Eq, Debug)
pub(all) struct LintFinding {
  code : String
  severity : LintSeverity
  message : String
  suggestion : String
}

///|
fn is_counter_name(metric : String) -> Bool {
  metric.has_suffix("_total") ||
  metric.has_suffix("_count") ||
  metric.has_suffix("_bucket") ||
  metric.has_suffix("_created")
}

///|
fn check_matchers(
  metric : String,
  matchers : Array[LabelMatcher],
  findings : Array[LintFinding],
) -> Unit {
  if metric == "" && matchers.length() == 0 {
    findings.push({
      code: "EMPTY_SELECTOR",
      severity: Error,
      message: "Selector '{}' has neither a metric name nor any label matchers.",
      suggestion: "Specify a metric name or at least one non-empty label matcher.",
    })
  }
  for i = 0; i < matchers.length(); i = i + 1 {
    let m = matchers[i]
    // Check duplicate matcher on same label & operator
    for j = 0; j < i; j = j + 1 {
      if matchers[j].name == m.name && matchers[j].op == m.op {
        findings.push({
          code: "DUPLICATE_MATCHER",
          severity: Warning,
          message: "Duplicate matcher on label '" +
          m.name +
          "' with operator " +
          m.op.symbol() +
          ".",
          suggestion: "Consolidate duplicate label matchers or combine with regex alternation.",
        })
        break
      }
    }
    if (m.op == Re || m.op == Nre) && (m.value == ".*" || m.value == ".+") {
      findings.push({
        code: "UNBOUNDED_REGEX",
        severity: Warning,
        message: "Label matcher " +
        m.name +
        m.op.symbol() +
        "\"" +
        m.value +
        "\" matches nearly all label values and hurts TSDB index efficiency.",
        suggestion: "Remove redundant wildcard regex or replace with exact != \"\" check.",
      })
    }
    if m.op == Re &&
      !m.value.contains("|") &&
      !m.value.contains("*") &&
      !m.value.contains("+") &&
      !m.value.contains(".") &&
      !m.value.contains("[") &&
      !m.value.contains("?") &&
      !m.value.contains("^") &&
      !m.value.contains("$") {
      findings.push({
        code: "REGEX_CAN_BE_EXACT",
        severity: Info,
        message: "Regex matcher " +
        m.name +
        "=~\"" +
        m.value +
        "\" contains no regex metacharacters.",
        suggestion: "Use exact equality " +
        m.name +
        "=\"" +
        m.value +
        "\" for faster lookup.",
      })
    }
  }
}

///|
fn lint_walk(
  expr : Expr,
  inside_rate_fn : Bool,
  findings : Array[LintFinding],
) -> Unit {
  match expr {
    NumberLiteral(_) | StringLiteral(_) => ()
    ParenExpr(inner) => lint_walk(inner, inside_rate_fn, findings)
    UnaryExpr(_, inner) => lint_walk(inner, inside_rate_fn, findings)
    VectorSelector(metric, matchers, _, _) => {
      check_matchers(metric, matchers, findings)
      if !inside_rate_fn && is_counter_name(metric) {
        findings.push({
          code: "COUNTER_WITHOUT_RATE",
          severity: Warning,
          message: "Counter metric '" +
          metric +
          "' is queried directly without rate(), irate(), or increase().",
          suggestion: "Wrap with rate(" +
          metric +
          "[5m]) or increase(" +
          metric +
          "[5m]).",
        })
      }
    }
    MatrixSelector(metric, matchers, _, _, _) =>
      check_matchers(metric, matchers, findings)
    SubqueryExpr(inner, range_ms, _, _, _) => {
      if range_ms > 86400000L {
        findings.push({
          code: "WIDE_SUBQUERY_RANGE",
          severity: Warning,
          message: "Subquery range " +
          format_duration(range_ms) +
          " exceeds 24h and can cause high memory/CPU load on Prometheus.",
          suggestion: "Use a recording rule instead of ad-hoc wide subqueries.",
        })
      }
      lint_walk(inner, inside_rate_fn, findings)
    }
    BinaryExpr(op, lhs, rhs, _) => {
      if op == Div {
        match rhs {
          NumberLiteral(v) if v == 0.0 =>
            findings.push({
              code: "DIV_BY_ZERO_LITERAL",
              severity: Error,
              message: "Division by literal 0 produces +Inf/-Inf/NaN.",
              suggestion: "Check divisor expression.",
            })
          _ => ()
        }
      }
      if op == Eq {
        match rhs {
          NumberLiteral(v) if v != v.floor() =>
            findings.push({
              code: "FLOAT_EXACT_EQUALITY",
              severity: Info,
              message: "Exact equality (==) against non-integer float " +
              v.to_string() +
              " is fragile due to IEEE-754 rounding.",
              suggestion: "Use a range threshold (> / <) or abs(x - target) < eps.",
            })
          _ => ()
        }
      }
      lint_walk(lhs, inside_rate_fn, findings)
      lint_walk(rhs, inside_rate_fn, findings)
    }
    AggregateExpr(_, inner, param, _) => {
      match param {
        Some(p) => lint_walk(p, false, findings)
        None => ()
      }
      lint_walk(inner, inside_rate_fn, findings)
    }
    CallExpr(name, args) => {
      let is_rate = name == "rate" ||
        name == "irate" ||
        name == "increase" ||
        name == "resets" ||
        name == "changes"
      if (name == "rate" || name == "increase") && args.length() == 1 {
        match args[0] {
          MatrixSelector(_, _, range_ms, _, _) if range_ms < 60000L =>
            findings.push({
              code: "SHORT_RATE_WINDOW",
              severity: Warning,
              message: name +
              "() window " +
              format_duration(range_ms) +
              " is shorter than 1m and may miss scrapes (< 2 samples).",
              suggestion: "Use at least 4x your scrape interval (typically [2m] or [5m]).",
            })
          _ => ()
        }
      }
      if name == "irate" && args.length() == 1 {
        match args[0] {
          MatrixSelector(_, _, range_ms, _, _) if range_ms > 600000L =>
            findings.push({
              code: "IRATE_LARGE_WINDOW",
              severity: Info,
              message: "irate() only uses the last two samples; window " +
              format_duration(range_ms) +
              " is unnecessarily large.",
              suggestion: "Use rate() for long-window trends, or reduce irate() range to [2m]-[5m].",
            })
          _ => ()
        }
      }
      if name == "histogram_quantile" && args.length() == 2 {
        match args[1] {
          AggregateExpr(Sum, _, _, By(lbls)) if !lbls.contains("le") =>
            findings.push({
              code: "HISTOGRAM_MISSING_LE",
              severity: Error,
              message: "histogram_quantile() inner sum by (...) drops required 'le' bucket label.",
              suggestion: "Add 'le' to the grouping clause, e.g., sum by (le, ...).",
            })
          AggregateExpr(Sum, _, _, NoGroup) =>
            findings.push({
              code: "HISTOGRAM_MISSING_LE",
              severity: Error,
              message: "histogram_quantile() inner sum() without 'by (le)' destroys histogram buckets.",
              suggestion: "Use sum by (le) (rate(..._bucket[5m])).",
            })
          _ => ()
        }
      }
      for i = 0; i < args.length(); i = i + 1 {
        lint_walk(args[i], is_rate || inside_rate_fn, findings)
      }
    }
  }
}

///|
/// Run static analysis on a parsed PromQL AST.
pub fn lint_expr(expr : Expr) -> Array[LintFinding] {
  let findings : Array[LintFinding] = []
  lint_walk(expr, false, findings)
  findings
}

///|
/// Parse and statically lint a PromQL query string.
pub fn lint_query(promql : String) -> Array[LintFinding] raise ParseError {
  lint_expr(parse(promql))
}

///|
#derive(Eq, Debug)
pub(all) enum AlertState {
  Inactive
  Pending
  Firing
}

///|
#derive(Eq, Debug)
pub(all) struct AlertRule {
  name : String
  expr_str : String
  for_ms : Int64
  labels : Array[(String, String)]
  annotations : Array[(String, String)]
}

///|
#derive(Eq, Debug)
pub(all) struct AlertInstance {
  rule_name : String
  labels : Labels
  annotations : Labels
  state : AlertState
  active_since_ms : Int64
  value : Double
}

///|
#derive(Eq, Debug)
pub(all) struct AlertStepSnapshot {
  ts_ms : Int64
  firing : Array[AlertInstance]
  pending : Array[AlertInstance]
}

///|
/// Expand basic Prometheus rule templates (`{{ $labels.<name> }}` and `{{ $value }}`).
fn render_alert_template(
  tmpl : String,
  sample_labels : Labels,
  sample_val : Double,
) -> String {
  if !tmpl.contains("{{") {
    return tmpl
  }
  let chars = tmpl.to_array()
  let len = chars.length()
  let buf = StringBuilder()
  let mut i = 0
  while i < len {
    if i + 1 < len && chars[i] == '{' && chars[i + 1] == '{' {
      let mut close = -1
      let mut j = i + 2
      while j + 1 < len {
        if chars[j] == '}' && chars[j + 1] == '}' {
          close = j
          break
        }
        j = j + 1
      }
      if close > 0 {
        let expr = String::from_array(chars[i + 2:close]).trim().to_owned()
        if expr == "$value" {
          buf.write_string(sample_val.to_string())
        } else if expr.has_prefix("$labels.") {
          let lbl_name = String::from_array(expr.to_array()[8:])
          buf.write_string(sample_labels.get(lbl_name))
        } else {
          buf.write_string(String::from_array(chars[i:close + 2]))
        }
        i = close + 2
        continue
      }
    }
    buf.write_char(chars[i])
    i = i + 1
  }
  buf.to_string()
}

///|
/// Simulate Prometheus alerting rules over [start_ms, end_ms] at step_ms intervals,
/// implementing exact `for:` Inactive -> Pending -> Firing state transitions.
pub fn eval_alert_rules(
  tsdb : Tsdb,
  rules : Array[AlertRule],
  start_ms : Int64,
  end_ms : Int64,
  step_ms : Int64,
  lookback_ms~ : Int64 = 300000L,
  range_mode~ : RangeMode = PromV3LeftOpen,
) -> Array[AlertStepSnapshot] raise {
  if step_ms <= 0L {
    raise EvalError("step_ms must be positive")
  }
  // Parse all rules upfront
  let parsed : Array[Expr] = []
  for i = 0; i < rules.length(); i = i + 1 {
    parsed.push(parse(rules[i].expr_str))
  }

  // Track active alerts across evaluation ticks: (key, active_since_ms)
  let mut active_keys : Array[String] = []
  let mut active_since : Array[Int64] = []

  let timeline : Array[AlertStepSnapshot] = []
  let mut t = start_ms
  while t <= end_ms {
    let next_keys : Array[String] = []
    let next_since : Array[Int64] = []
    let firing : Array[AlertInstance] = []
    let pending : Array[AlertInstance] = []

    for r = 0; r < rules.length(); r = r + 1 {
      let rule = rules[r]
      let val = eval_instant(
        tsdb,
        parsed[r],
        t,
        lookback_ms~,
        eval_interval_ms=step_ms,
        range_mode~,
      )
      let samples : Array[VectorSample] = match val {
        Vector(v) => v
        Scalar(x) => [{ labels: Labels::empty(), ts_ms: t, value: x, }]
        _ => []
      }

      for i = 0; i < samples.length(); i = i + 1 {
        let s = samples[i]
        let base_lbl = s.labels.drop("__name__")
        let mut lbl = base_lbl.set("alertname", rule.name)
        for k = 0; k < rule.labels.length(); k = k + 1 {
          let rendered_v = render_alert_template(
            rule.labels[k].1,
            base_lbl,
            s.value,
          )
          lbl = lbl.set(rule.labels[k].0, rendered_v)
        }
        let ann_pairs : Array[(String, String)] = []
        for k = 0; k < rule.annotations.length(); k = k + 1 {
          let rendered_a = render_alert_template(
            rule.annotations[k].1,
            base_lbl,
            s.value,
          )
          ann_pairs.push((rule.annotations[k].0, rendered_a))
        }
        let ann = Labels::from_pairs(ann_pairs)

        let key = rule.name + "|" + lbl.signature()
        if next_keys.contains(key) {
          continue
        }
        // Check if active in previous tick
        let mut since = t
        for j = 0; j < active_keys.length(); j = j + 1 {
          if active_keys[j] == key {
            since = active_since[j]
            break
          }
        }
        next_keys.push(key)
        next_since.push(since)

        let state : AlertState = if t - since >= rule.for_ms {
          Firing
        } else {
          Pending
        }
        let inst : AlertInstance = {
          rule_name: rule.name,
          labels: lbl,
          annotations: ann,
          state,
          active_since_ms: since,
          value: s.value,
        }
        match state {
          Firing => firing.push(inst)
          Pending => pending.push(inst)
          Inactive => ()
        }
      }
    }

    active_keys = next_keys
    active_since = next_since
    timeline.push({ ts_ms: t, firing, pending, })
    t = t + step_ms
  }
  timeline
}

///|
/// Materialize Prometheus built-in `ALERTS` (`alertstate="pending"|"firing"`) and
/// `ALERTS_FOR_STATE` series into `tsdb` from evaluated alert snapshots, matching
/// upstream `rules/alerting.go` & `promtool test rules`.
pub fn materialize_alerts_series(
  tsdb : Tsdb,
  snaps : Array[AlertStepSnapshot],
) -> Unit {
  for i = 0; i < snaps.length(); i = i + 1 {
    let snap = snaps[i]
    for p = 0; p < snap.pending.length(); p = p + 1 {
      let inst = snap.pending[p]
      let al_lbl = inst.labels
        .set("__name__", "ALERTS")
        .set("alertstate", "pending")
      let fs_lbl = inst.labels.set("__name__", "ALERTS_FOR_STATE")
      tsdb.add_sample(al_lbl, snap.ts_ms, 1.0)
      tsdb.add_sample(
        fs_lbl,
        snap.ts_ms,
        inst.active_since_ms.to_double() / 1000.0,
      )
    }
    for f = 0; f < snap.firing.length(); f = f + 1 {
      let inst = snap.firing[f]
      let al_lbl = inst.labels
        .set("__name__", "ALERTS")
        .set("alertstate", "firing")
      let fs_lbl = inst.labels.set("__name__", "ALERTS_FOR_STATE")
      tsdb.add_sample(al_lbl, snap.ts_ms, 1.0)
      tsdb.add_sample(
        fs_lbl,
        snap.ts_ms,
        inst.active_since_ms.to_double() / 1000.0,
      )
    }
  }
}
