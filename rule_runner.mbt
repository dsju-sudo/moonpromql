///|
/// Declarative `promtool test rules`-style Offline Rule & PromQL Test Runner.
/// Executes structured unit-test specifications containing input series,
/// recording rules, PromQL expression assertions, and alert firing assertions.

///|
#derive(Eq, Debug)
pub(all) struct ExpectedSample {
  labels_prom : String
  value : Double
}

///|
#derive(Eq, Debug)
pub(all) struct ExprTestCase {
  expr : String
  eval_time_ms : Int64
  expected : Array[ExpectedSample]
  tolerance : Double
}

///|
#derive(Eq, Debug)
pub(all) struct AlertTestCase {
  eval_time_ms : Int64
  alertname : String
  expected_firing_count : Int32
}

///|
#derive(Eq, Debug)
pub(all) struct RuleTestSpec {
  name : String
  interval_ms : Int64
  input_series : Array[String]
  recording_rules : Array[RecordingRule]
  alert_rules : Array[AlertRule]
  expr_tests : Array[ExprTestCase]
  alert_tests : Array[AlertTestCase]
}

///|
#derive(Eq, Debug)
pub(all) struct RuleTestReport {
  spec_name : String
  passed : Int32
  failed : Int32
  failures : Array[String]
}

///|
fn sample_labels_match(actual : Labels, expected_prom : String) -> Bool {
  let parsed : Labels? = Some(Labels::from_prom_selector(expected_prom)) catch {
    _ => None
  }
  match parsed {
    Some(exp_lbl) => actual == exp_lbl
    None => actual.to_prom_string() == expected_prom
  }
}

///|
fn float_values_match(actual : Double, expected : Double, tol : Double) -> Bool {
  if expected.is_nan() {
    actual.is_nan()
  } else if expected.is_pos_inf() {
    actual.is_pos_inf()
  } else if expected.is_neg_inf() {
    actual.is_neg_inf()
  } else {
    !actual.is_nan() && (actual - expected).abs() <= tol
  }
}

///|
/// Find the latest alert snapshot evaluated at or before `eval_time_ms`
/// (matching Prometheus `promtool test rules` behavior when `eval_time` falls between ticks).
fn snapshot_at_or_before(
  snaps : Array[AlertStepSnapshot],
  eval_time_ms : Int64,
) -> AlertStepSnapshot? {
  let mut best : AlertStepSnapshot? = None
  for i = 0; i < snaps.length(); i = i + 1 {
    if snaps[i].ts_ms <= eval_time_ms {
      best = Some(snaps[i])
    } else {
      break
    }
  }
  best
}

///|
pub fn run_rule_test_spec(
  spec : RuleTestSpec,
  eval_interval_ms~ : Int64 = 0L,
  lookback_ms~ : Int64 = 300000L,
  range_mode~ : RangeMode = PromV3LeftOpen,
) -> RuleTestReport raise {
  let eval_step = if eval_interval_ms > 0L {
    eval_interval_ms
  } else {
    spec.interval_ms
  }
  let db = Tsdb::new()
  for i = 0; i < spec.input_series.length(); i = i + 1 {
    db.load_prom_series(spec.interval_ms, spec.input_series[i])
  }

  // Determine maximum evaluation time needed across all assertions
  let mut max_ts = 0L
  for i = 0; i < spec.expr_tests.length(); i = i + 1 {
    if spec.expr_tests[i].eval_time_ms > max_ts {
      max_ts = spec.expr_tests[i].eval_time_ms
    }
  }
  for i = 0; i < spec.alert_tests.length(); i = i + 1 {
    if spec.alert_tests[i].eval_time_ms > max_ts {
      max_ts = spec.alert_tests[i].eval_time_ms
    }
  }

  if spec.recording_rules.length() > 0 {
    let _ = eval_recording_rules(
      db,
      spec.name,
      spec.recording_rules,
      0L,
      max_ts,
      eval_step,
      lookback_ms~,
      range_mode~,
    )
  }

  let mut passed = 0
  let mut failed = 0
  let failures : Array[String] = []

  // 1. Run PromQL expression assertions
  for i = 0; i < spec.expr_tests.length(); i = i + 1 {
    let tc = spec.expr_tests[i]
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
                "expr '" +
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
            "expr '" +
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
          failures.push("scalar expr '" + tc.expr + "' got " + v.to_string())
        }
      _ => {
        failed = failed + 1
        failures.push("expr '" + tc.expr + "' returned unsupported value type")
      }
    }
  }

  // 2. Run Alerting rule assertions
  if spec.alert_tests.length() > 0 {
    let snaps = eval_alert_rules(
      db,
      spec.alert_rules,
      0L,
      max_ts,
      eval_step,
      lookback_ms~,
      range_mode~,
    )
    for i = 0; i < spec.alert_tests.length(); i = i + 1 {
      let at = spec.alert_tests[i]
      let mut actual_count = 0
      match snapshot_at_or_before(snaps, at.eval_time_ms) {
        Some(snap) =>
          for f = 0; f < snap.firing.length(); f = f + 1 {
            if snap.firing[f].rule_name == at.alertname {
              actual_count = actual_count + 1
            }
          }
        None => ()
      }
      if actual_count == at.expected_firing_count {
        passed = passed + 1
      } else {
        failed = failed + 1
        failures.push(
          "alert '" +
          at.alertname +
          "' at " +
          format_duration(at.eval_time_ms) +
          ": expected " +
          at.expected_firing_count.to_string() +
          " firing, got " +
          actual_count.to_string(),
        )
      }
    }
  }

  { spec_name: spec.name, passed, failed, failures, }
}
