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
pub fn run_rule_test_spec(spec : RuleTestSpec) -> RuleTestReport raise {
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
      spec.interval_ms,
    )
  }

  let mut passed = 0
  let mut failed = 0
  let failures : Array[String] = []

  // 1. Run PromQL expression assertions
  for i = 0; i < spec.expr_tests.length(); i = i + 1 {
    let tc = spec.expr_tests[i]
    let val = query_instant(db, tc.expr, tc.eval_time_ms)
    match val {
      Vector(vs) => {
        let mut ok = vs.length() == tc.expected.length()
        if ok {
          for e = 0; e < tc.expected.length(); e = e + 1 {
            let exp = tc.expected[e]
            let mut found = false
            for a = 0; a < vs.length(); a = a + 1 {
              if vs[a].labels.to_prom_string() == exp.labels_prom &&
                (vs[a].value - exp.value).abs() <= tc.tolerance {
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
          (v - tc.expected[0].value).abs() <= tc.tolerance {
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
      spec.interval_ms,
    )
    for i = 0; i < spec.alert_tests.length(); i = i + 1 {
      let at = spec.alert_tests[i]
      let mut actual_count = 0
      for s = 0; s < snaps.length(); s = s + 1 {
        if snaps[s].ts_ms == at.eval_time_ms {
          for f = 0; f < snaps[s].firing.length(); f = f + 1 {
            if snaps[s].firing[f].rule_name == at.alertname {
              actual_count = actual_count + 1
            }
          }
          break
        }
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
