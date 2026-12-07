///|
/// Pure-MoonBit Prometheus `promtool test rules` YAML Parser & Executor.
/// Parses Prometheus rule files (`groups` / `rules`) and unit-test YAML
/// files (`evaluation_interval`, `interval`, `input_series`, `promql_expr_test`,
/// `alert_rule_test` with `exp_labels` & `exp_annotations`) with zero external
/// dependencies, then executes them end-to-end against `moonpromql`.

///|
#derive(Eq, Debug)
pub(all) struct YamlExpectedAlert {
  exp_labels : Array[(String, String)]
  exp_annotations : Array[(String, String)]
}

///|
#derive(Eq, Debug)
pub(all) struct YamlAlertExpectation {
  alertname : String
  eval_time_ms : Int64
  expected_count : Int32
  required_labels : Array[(String, String)]
  expected_alerts : Array[YamlExpectedAlert]
}

///|
#derive(Eq, Debug)
pub(all) struct YamlTestGroup {
  name : String
  series_interval_ms : Int64
  input_series : Array[String]
  expr_tests : Array[ExprTestCase]
  alert_tests : Array[YamlAlertExpectation]
}

///|
#derive(Eq, Debug)
pub(all) struct YamlRuleSuite {
  evaluation_interval_ms : Int64
  series_interval_ms : Int64
  recording_rules : Array[RecordingRule]
  alert_rules : Array[AlertRule]
  input_series : Array[String]
  expr_tests : Array[ExprTestCase]
  alert_tests : Array[YamlAlertExpectation]
  test_groups : Array[YamlTestGroup]
}

///|
fn count_indent(line : String) -> Int32 {
  let chars = line.to_array()
  let mut i = 0
  while i < chars.length() && chars[i] == ' ' {
    i = i + 1
  }
  i
}

///|
fn strip_yaml_comment(line : String) -> String {
  let chars = line.to_array()
  let mut in_single = false
  let mut in_double = false
  for i = 0; i < chars.length(); i = i + 1 {
    let c = chars[i]
    if c == '\'' && !in_double {
      in_single = !in_single
    } else if c == '"' && !in_single {
      in_double = !in_double
    } else if c == '#' && !in_single && !in_double {
      if i == 0 || chars[i - 1] == ' ' || chars[i - 1] == '\t' {
        return String::from_array(chars[0:i])
      }
    }
  }
  line
}

///|
fn unquote_yaml_scalar(raw : String) -> String {
  let s = raw.trim().to_owned()
  let chars = s.to_array()
  let len = chars.length()
  if len >= 2 &&
    (
      (chars[0] == '"' && chars[len - 1] == '"') ||
      (chars[0] == '\'' && chars[len - 1] == '\'')
    ) {
    let inner = String::from_array(chars[1:len - 1])
    if chars[0] == '"' {
      let ic = inner.to_array()
      let buf = StringBuilder()
      let mut i = 0
      while i < ic.length() {
        if ic[i] == '\\' && i + 1 < ic.length() {
          match ic[i + 1] {
            '"' => buf.write_char('"')
            '\\' => buf.write_char('\\')
            'n' => buf.write_char('\n')
            't' => buf.write_char('\t')
            other => {
              buf.write_char('\\')
              buf.write_char(other)
            }
          }
          i = i + 2
        } else {
          buf.write_char(ic[i])
          i = i + 1
        }
      }
      return buf.to_string()
    }
    return inner
  }
  s
}

///|
fn split_kv(line : String) -> (String, String)? {
  let chars = line.to_array()
  let mut in_single = false
  let mut in_double = false
  for i = 0; i < chars.length(); i = i + 1 {
    let c = chars[i]
    if c == '\'' && !in_double {
      in_single = !in_single
    } else if c == '"' && !in_single {
      in_double = !in_double
    } else if c == ':' && !in_single && !in_double {
      if i + 1 == chars.length() || chars[i + 1] == ' ' || chars[i + 1] == '\t' {
        let key = String::from_array(chars[0:i]).trim().to_owned()
        let val = if i + 1 < chars.length() {
          String::from_array(chars[i + 1:]).trim().to_owned()
        } else {
          ""
        }
        return Some((key, val))
      }
    }
  }
  None
}

///|
fn split_lines(text : String) -> Array[String] {
  let out : Array[String] = []
  let chars = text.to_array()
  let mut start = 0
  for i = 0; i < chars.length(); i = i + 1 {
    if chars[i] == '\n' {
      let end = if i > start && chars[i - 1] == '\r' { i - 1 } else { i }
      out.push(String::from_array(chars[start:end]))
      start = i + 1
    }
  }
  if start <= chars.length() {
    let end = if chars.length() > start && chars[chars.length() - 1] == '\r' {
      chars.length() - 1
    } else {
      chars.length()
    }
    out.push(String::from_array(chars[start:end]))
  }
  out
}

///|
fn parse_inline_label_map(raw : String) -> Array[(String, String)] {
  let s = raw.trim().to_owned()
  let chars = s.to_array()
  if chars.length() < 2 || chars[0] != '{' || chars[chars.length() - 1] != '}' {
    return []
  }
  let inner = String::from_array(chars[1:chars.length() - 1])
  let out : Array[(String, String)] = []
  let parts : Array[String] = []
  let ic = inner.to_array()
  let mut start = 0
  let mut in_q = false
  for i = 0; i < ic.length(); i = i + 1 {
    if ic[i] == '"' || ic[i] == '\'' {
      in_q = !in_q
    } else if ic[i] == ',' && !in_q {
      parts.push(String::from_array(ic[start:i]))
      start = i + 1
    }
  }
  if start < ic.length() {
    parts.push(String::from_array(ic[start:]))
  }
  for i = 0; i < parts.length(); i = i + 1 {
    match split_kv(parts[i]) {
      Some((k, v)) => out.push((unquote_yaml_scalar(k), unquote_yaml_scalar(v)))
      None => ()
    }
  }
  out
}

///|
/// Parse a Prometheus rule + test YAML document into a strongly-typed `YamlRuleSuite`.
/// Supports standard `promtool test rules` YAML blocks:
/// - `evaluation_interval: 1m` (default `1m`)
/// - `tests:` -> `interval:` (defaults to `evaluation_interval` when omitted)
/// - `groups:` -> `rules:` (`record:` / `alert:`, `expr:`, `for:`, `labels:`, `annotations:`)
/// - `input_series:` (`series:`, `values:`)
/// - `promql_expr_test:` (`expr:`, `eval_time:`, `exp_samples:` -> `labels:`, `value:`)
/// - `alert_rule_test:` (`eval_time:`, `alertname:`, `exp_alerts:` -> `exp_labels:`, `exp_annotations:`)
pub fn parse_promtool_yaml(
  yaml_text : String,
) -> YamlRuleSuite raise ParseError {
  let raw_lines = split_lines(yaml_text)
  let lines : Array[(Int32, String)] = []
  for i = 0; i < raw_lines.length(); i = i + 1 {
    let cleaned = strip_yaml_comment(raw_lines[i])
    let trimmed = cleaned.trim().to_owned()
    if trimmed != "" {
      lines.push((count_indent(cleaned), trimmed))
    }
  }

  let mut eval_interval_ms = 60000L
  let recording_rules : Array[RecordingRule] = []
  let alert_rules : Array[AlertRule] = []
  let test_groups : Array[YamlTestGroup] = []

  // Section state machine
  let mut in_tests = false
  let mut tests_item_indent = -1
  let mut section = "" // "rules" | "input_series" | "promql_expr_test" | "alert_rule_test"
  let mut sub_map = "" // "labels" | "annotations" | "exp_labels" | "exp_annotations"
  let mut sub_map_indent = 0

  // Working buffers for current test group
  let mut cur_tg_active = false
  let mut cur_tg_name = ""
  let mut cur_tg_has_interval = false
  let mut cur_tg_interval_ms = 60000L
  let mut cur_tg_series : Array[String] = []
  let mut cur_tg_expr_tests : Array[ExprTestCase] = []
  let mut cur_tg_alert_tests : Array[YamlAlertExpectation] = []

  // Working buffers for current rule
  let mut cur_record = ""
  let mut cur_alert = ""
  let mut cur_expr = ""
  let mut cur_for_ms = 0L
  let mut cur_labels : Array[(String, String)] = []
  let mut cur_annotations : Array[(String, String)] = []

  // Working buffers for current input_series item
  let mut cur_series = ""
  let mut cur_values = ""
  let mut cur_has_values = false

  // Working buffers for current promql_expr_test item
  let mut cur_test_expr = ""
  let mut cur_test_time = 0L
  let mut cur_exp_samples : Array[ExpectedSample] = []
  let mut cur_sample_labels = ""
  let mut cur_sample_has_labels = false
  let mut cur_sample_has_val = false
  let mut cur_sample_val = 0.0

  // Working buffers for current alert_rule_test item
  let mut cur_at_time = 0L
  let mut cur_at_name = ""
  let mut cur_exp_alerts : Array[YamlExpectedAlert] = []
  let mut cur_ea_open = false
  let mut cur_ea_labels : Array[(String, String)] = []
  let mut cur_ea_annotations : Array[(String, String)] = []

  fn flush_rule() -> Unit {
    if cur_record != "" && cur_expr != "" {
      recording_rules.push({
        record: cur_record,
        expr_str: cur_expr,
        labels: cur_labels.copy(),
      })
    } else if cur_alert != "" && cur_expr != "" {
      alert_rules.push({
        name: cur_alert,
        expr_str: cur_expr,
        for_ms: cur_for_ms,
        labels: cur_labels.copy(),
        annotations: cur_annotations.copy(),
      })
    }
    cur_record = ""
    cur_alert = ""
    cur_expr = ""
    cur_for_ms = 0L
    cur_labels = []
    cur_annotations = []
  }

  fn flush_series() -> Unit {
    if cur_series != "" && cur_has_values {
      cur_tg_active = true
      cur_tg_series.push(cur_series + " " + cur_values)
    }
    cur_series = ""
    cur_values = ""
    cur_has_values = false
  }

  fn flush_sample() -> Unit {
    if cur_sample_has_labels && cur_sample_has_val {
      cur_exp_samples.push({
        labels_prom: cur_sample_labels,
        value: cur_sample_val,
      })
    }
    cur_sample_labels = ""
    cur_sample_has_labels = false
    cur_sample_has_val = false
    cur_sample_val = 0.0
  }

  fn flush_expr_test() -> Unit {
    flush_sample()
    if cur_test_expr != "" {
      cur_tg_active = true
      cur_tg_expr_tests.push({
        expr: cur_test_expr,
        eval_time_ms: cur_test_time,
        expected: cur_exp_samples.copy(),
        tolerance: 1.0e-5,
      })
    }
    cur_test_expr = ""
    cur_test_time = 0L
    cur_exp_samples = []
  }

  fn flush_expected_alert_item() -> Unit {
    if cur_ea_open {
      cur_exp_alerts.push({
        exp_labels: cur_ea_labels.copy(),
        exp_annotations: cur_ea_annotations.copy(),
      })
    }
    cur_ea_open = false
    cur_ea_labels = []
    cur_ea_annotations = []
  }

  fn flush_alert_test() -> Unit {
    flush_expected_alert_item()
    if cur_at_name != "" {
      cur_tg_active = true
      let flat_labels : Array[(String, String)] = []
      for k = 0; k < cur_exp_alerts.length(); k = k + 1 {
        let lbls = cur_exp_alerts[k].exp_labels
        for m = 0; m < lbls.length(); m = m + 1 {
          flat_labels.push(lbls[m])
        }
      }
      cur_tg_alert_tests.push({
        alertname: cur_at_name,
        eval_time_ms: cur_at_time,
        expected_count: cur_exp_alerts.length(),
        required_labels: flat_labels,
        expected_alerts: cur_exp_alerts.copy(),
      })
    }
    cur_at_name = ""
    cur_at_time = 0L
    cur_exp_alerts = []
  }

  fn flush_section_items() -> Unit {
    flush_rule()
    flush_series()
    flush_expr_test()
    flush_alert_test()
  }

  fn flush_test_group() -> Unit {
    flush_section_items()
    if cur_tg_active ||
      cur_tg_series.length() > 0 ||
      cur_tg_expr_tests.length() > 0 ||
      cur_tg_alert_tests.length() > 0 {
      let eff_interval = if cur_tg_has_interval {
        cur_tg_interval_ms
      } else {
        eval_interval_ms
      }
      let gname = if cur_tg_name != "" {
        cur_tg_name
      } else {
        "group_" + (test_groups.length() + 1).to_string()
      }
      test_groups.push({
        name: gname,
        series_interval_ms: eff_interval,
        input_series: cur_tg_series.copy(),
        expr_tests: cur_tg_expr_tests.copy(),
        alert_tests: cur_tg_alert_tests.copy(),
      })
    }
    cur_tg_active = false
    cur_tg_name = ""
    cur_tg_has_interval = false
    cur_tg_interval_ms = eval_interval_ms
    cur_tg_series = []
    cur_tg_expr_tests = []
    cur_tg_alert_tests = []
  }

  for i = 0; i < lines.length(); i = i + 1 {
    let (indent, text) = lines[i]

    // Close nested map when indentation drops to or above sub_map_indent
    if sub_map != "" && indent <= sub_map_indent {
      sub_map = ""
    }

    // Handle nested key: value inside labels / annotations / exp_labels / exp_annotations
    if sub_map != "" && !text.has_prefix("- ") {
      match split_kv(text) {
        Some((k, v)) => {
          let pair = (unquote_yaml_scalar(k), unquote_yaml_scalar(v))
          if sub_map == "labels" {
            cur_labels.push(pair)
          } else if sub_map == "annotations" {
            cur_annotations.push(pair)
          } else if sub_map == "exp_labels" {
            cur_ea_labels.push(pair)
          } else if sub_map == "exp_annotations" {
            cur_ea_annotations.push(pair)
          }
          continue
        }
        None => ()
      }
    }

    let is_item = text.has_prefix("- ")
    let body = if is_item {
      String::from_array(text.to_array()[2:]).trim().to_owned()
    } else {
      text
    }

    match split_kv(body) {
      Some((key, raw_val)) => {
        let val = unquote_yaml_scalar(raw_val)

        if key == "evaluation_interval" && indent == 0 {
          eval_interval_ms = parse_duration_str(val)
          continue
        }
        if key == "groups" && indent == 0 {
          flush_test_group()
          in_tests = false
          section = ""
          continue
        }
        if key == "tests" && indent == 0 {
          flush_section_items()
          in_tests = true
          tests_item_indent = -1
          section = ""
          continue
        }
        if key == "rule_files" && indent == 0 {
          continue
        }

        // Detect start of a new test group item under `tests:`
        if in_tests &&
          is_item &&
          (
            key == "interval" ||
            key == "name" ||
            key == "input_series" ||
            key == "promql_expr_test" ||
            key == "alert_rule_test"
          ) {
          if tests_item_indent == -1 {
            tests_item_indent = indent
          }
          if indent == tests_item_indent {
            flush_test_group()
            cur_tg_active = true
            section = ""
          }
        }

        if key == "interval" {
          if in_tests {
            cur_tg_has_interval = true
            cur_tg_interval_ms = parse_duration_str(val)
            cur_tg_active = true
          }
          continue
        }
        if in_tests &&
          key == "name" &&
          (section == "" || (is_item && indent == tests_item_indent)) {
          cur_tg_name = val
          cur_tg_active = true
          continue
        }

        if key == "rules" && val == "" {
          flush_section_items()
          section = "rules"
          continue
        }
        if key == "input_series" && val == "" {
          flush_section_items()
          section = "input_series"
          cur_tg_active = true
          continue
        }
        if key == "promql_expr_test" && val == "" {
          flush_section_items()
          section = "promql_expr_test"
          cur_tg_active = true
          continue
        }
        if key == "alert_rule_test" && val == "" {
          flush_section_items()
          section = "alert_rule_test"
          cur_tg_active = true
          continue
        }

        if section == "rules" {
          if is_item {
            flush_rule()
          }
          if key == "record" {
            cur_record = val
          } else if key == "alert" {
            cur_alert = val
          } else if key == "expr" {
            cur_expr = val
          } else if key == "for" {
            cur_for_ms = parse_duration_str(val)
          } else if key == "labels" {
            if val == "" {
              sub_map = "labels"
              sub_map_indent = if is_item { indent + 2 } else { indent }
            } else {
              cur_labels = parse_inline_label_map(val)
            }
          } else if key == "annotations" {
            if val == "" {
              sub_map = "annotations"
              sub_map_indent = if is_item { indent + 2 } else { indent }
            } else {
              cur_annotations = parse_inline_label_map(val)
            }
          }
        } else if section == "input_series" {
          if is_item {
            flush_series()
          }
          if key == "series" {
            cur_series = val
          } else if key == "values" {
            cur_values = val
            cur_has_values = true
          }
        } else if section == "promql_expr_test" {
          if key == "exp_samples" && (val == "" || val == "[]") {
            continue
          }
          if key == "expr" || key == "eval_time" {
            if is_item {
              flush_expr_test()
            }
            if key == "expr" {
              cur_test_expr = val
            } else {
              cur_test_time = parse_duration_str(val)
            }
          } else if key == "labels" || key == "value" {
            if is_item {
              flush_sample()
            }
            if key == "labels" {
              cur_sample_labels = val
              cur_sample_has_labels = true
            } else {
              cur_sample_val = parse_float_str(val, 0)
              cur_sample_has_val = true
            }
          }
        } else if section == "alert_rule_test" {
          if key == "exp_alerts" {
            if val == "[]" {
              flush_expected_alert_item()
              cur_exp_alerts = []
            }
            continue
          }
          if key == "eval_time" || key == "alertname" {
            if is_item {
              flush_alert_test()
            }
            if key == "eval_time" {
              cur_at_time = parse_duration_str(val)
            } else {
              cur_at_name = val
            }
          } else if key == "exp_labels" {
            if is_item {
              flush_expected_alert_item()
              cur_ea_open = true
            } else if !cur_ea_open {
              cur_ea_open = true
            }
            if val == "" {
              sub_map = "exp_labels"
              sub_map_indent = if is_item { indent + 2 } else { indent }
            } else {
              let pairs = parse_inline_label_map(val)
              for k = 0; k < pairs.length(); k = k + 1 {
                cur_ea_labels.push(pairs[k])
              }
            }
          } else if key == "exp_annotations" {
            if is_item {
              flush_expected_alert_item()
              cur_ea_open = true
            } else if !cur_ea_open {
              cur_ea_open = true
            }
            if val == "" {
              sub_map = "exp_annotations"
              sub_map_indent = if is_item { indent + 2 } else { indent }
            } else {
              let pairs = parse_inline_label_map(val)
              for k = 0; k < pairs.length(); k = k + 1 {
                cur_ea_annotations.push(pairs[k])
              }
            }
          }
        }
      }
      None => ()
    }
  }

  flush_test_group()

  let first_series_interval = if test_groups.length() > 0 {
    test_groups[0].series_interval_ms
  } else {
    eval_interval_ms
  }
  let all_series : Array[String] = []
  let all_expr_tests : Array[ExprTestCase] = []
  let all_alert_tests : Array[YamlAlertExpectation] = []
  for g = 0; g < test_groups.length(); g = g + 1 {
    let tg = test_groups[g]
    for k = 0; k < tg.input_series.length(); k = k + 1 {
      all_series.push(tg.input_series[k])
    }
    for k = 0; k < tg.expr_tests.length(); k = k + 1 {
      all_expr_tests.push(tg.expr_tests[k])
    }
    for k = 0; k < tg.alert_tests.length(); k = k + 1 {
      all_alert_tests.push(tg.alert_tests[k])
    }
  }

  {
    evaluation_interval_ms: eval_interval_ms,
    series_interval_ms: first_series_interval,
    recording_rules,
    alert_rules,
    input_series: all_series,
    expr_tests: all_expr_tests,
    alert_tests: all_alert_tests,
    test_groups,
  }
}

///|
fn alert_instance_matches_expectation(
  inst : AlertInstance,
  exp : YamlExpectedAlert,
) -> Bool {
  for k = 0; k < exp.exp_labels.length(); k = k + 1 {
    let (lk, lv) = exp.exp_labels[k]
    if inst.labels.get(lk) != lv {
      return false
    }
  }
  for k = 0; k < exp.exp_annotations.length(); k = k + 1 {
    let (ak, av) = exp.exp_annotations[k]
    if inst.annotations.get(ak) != av {
      return false
    }
  }
  true
}

///|
/// Parse and execute a complete `promtool test rules` YAML specification,
/// decoupling `interval` (scrape interval for `input_series`) from
/// `evaluation_interval` (rule & alert tick step), and returning a `RuleTestReport`.
pub fn run_promtool_yaml(
  suite_name : String,
  yaml_text : String,
  lookback_ms~ : Int64 = 300000L,
  range_mode~ : RangeMode = PromV3LeftOpen,
) -> RuleTestReport raise {
  let suite = parse_promtool_yaml(yaml_text)
  let eval_step = suite.evaluation_interval_ms
  let mut passed = 0
  let mut failed = 0
  let failures : Array[String] = []

  for g = 0; g < suite.test_groups.length(); g = g + 1 {
    let tg = suite.test_groups[g]
    let db = Tsdb::new()
    for i = 0; i < tg.input_series.length(); i = i + 1 {
      db.load_prom_series(tg.series_interval_ms, tg.input_series[i])
    }

    let mut max_ts = 0L
    for i = 0; i < tg.expr_tests.length(); i = i + 1 {
      if tg.expr_tests[i].eval_time_ms > max_ts {
        max_ts = tg.expr_tests[i].eval_time_ms
      }
    }
    for i = 0; i < tg.alert_tests.length(); i = i + 1 {
      if tg.alert_tests[i].eval_time_ms > max_ts {
        max_ts = tg.alert_tests[i].eval_time_ms
      }
    }

    if suite.recording_rules.length() > 0 {
      let _ = eval_recording_rules(
        db,
        suite_name + ":" + tg.name,
        suite.recording_rules,
        0L,
        max_ts,
        eval_step,
        lookback_ms~,
        range_mode~,
      )
    }

    let snaps : Array[AlertStepSnapshot] = if suite.alert_rules.length() > 0 {
      let evaluated_snaps = eval_alert_rules(
        db,
        suite.alert_rules,
        0L,
        max_ts,
        eval_step,
        lookback_ms~,
        range_mode~,
      )
      materialize_alerts_series(db, evaluated_snaps)
      evaluated_snaps
    } else {
      []
    }

    // 1. Verify promql_expr_test assertions
    for i = 0; i < tg.expr_tests.length(); i = i + 1 {
      let tc = tg.expr_tests[i]
      let val = query_instant(
        db,
        tc.expr,
        tc.eval_time_ms,
        lookback_ms~,
        eval_interval_ms=eval_step,
        range_mode~,
      )
      match val {
        Vector(vs) => {
          let mut ok = vs.length() == tc.expected.length()
          if ok {
            let used : Array[Bool] = Array::make(vs.length(), false)
            for e = 0; e < tc.expected.length(); e = e + 1 {
              let exp = tc.expected[e]
              let mut found = false
              for a = 0; a < vs.length(); a = a + 1 {
                if !used[a] &&
                  sample_labels_match(vs[a].labels, exp.labels_prom) &&
                  float_values_match(vs[a].value, exp.value, tc.tolerance) {
                  used[a] = true
                  found = true
                  break
                }
              }
              if !found {
                ok = false
                failures.push(
                  "[" +
                  tg.name +
                  "] expr '" +
                  tc.expr +
                  "' at " +
                  format_duration(tc.eval_time_ms) +
                  ": missing expected " +
                  exp.labels_prom +
                  "=" +
                  exp.value.to_string(),
                )
                break
              }
            }
          } else {
            failures.push(
              "[" +
              tg.name +
              "] expr '" +
              tc.expr +
              "' at " +
              format_duration(tc.eval_time_ms) +
              ": expected " +
              tc.expected.length().to_string() +
              " series, got " +
              vs.length().to_string(),
            )
          }
          if ok {
            passed = passed + 1
          } else {
            failed = failed + 1
          }
        }
        Scalar(v) =>
          if tc.expected.length() == 1 &&
            float_values_match(v, tc.expected[0].value, tc.tolerance) {
            passed = passed + 1
          } else {
            failed = failed + 1
            failures.push(
              "[" +
              tg.name +
              "] scalar expr '" +
              tc.expr +
              "' got " +
              v.to_string(),
            )
          }
        _ => {
          failed = failed + 1
          failures.push(
            "[" +
            tg.name +
            "] expr '" +
            tc.expr +
            "' returned unsupported value type",
          )
        }
      }
    }

    // 2. Verify alert_rule_test assertions
    if tg.alert_tests.length() > 0 {
      for i = 0; i < tg.alert_tests.length(); i = i + 1 {
        let at = tg.alert_tests[i]
        let actual_firing : Array[AlertInstance] = []
        match snapshot_at_or_before(snaps, at.eval_time_ms) {
          Some(snap) =>
            for f = 0; f < snap.firing.length(); f = f + 1 {
              if snap.firing[f].rule_name == at.alertname {
                actual_firing.push(snap.firing[f])
              }
            }
          None => ()
        }
        if actual_firing.length() != at.expected_count {
          failed = failed + 1
          failures.push(
            "[" +
            tg.name +
            "] alert '" +
            at.alertname +
            "' at " +
            format_duration(at.eval_time_ms) +
            ": expected " +
            at.expected_count.to_string() +
            " firing, got " +
            actual_firing.length().to_string(),
          )
          continue
        }
        let used_inst : Array[Bool] = Array::make(actual_firing.length(), false)
        let mut all_exp_matched = true
        for e = 0; e < at.expected_alerts.length(); e = e + 1 {
          let exp_a = at.expected_alerts[e]
          let mut matched_one = false
          for f = 0; f < actual_firing.length(); f = f + 1 {
            if !used_inst[f] &&
              alert_instance_matches_expectation(actual_firing[f], exp_a) {
              used_inst[f] = true
              matched_one = true
              break
            }
          }
          if !matched_one {
            all_exp_matched = false
            break
          }
        }
        if all_exp_matched {
          passed = passed + 1
        } else {
          failed = failed + 1
          failures.push(
            "[" +
            tg.name +
            "] alert '" +
            at.alertname +
            "' at " +
            format_duration(at.eval_time_ms) +
            ": firing alert labels/annotations did not match expectations",
          )
        }
      }
    }
  }

  { spec_name: suite_name, passed, failed, failures, }
}
