///|
/// Pure-MoonBit Prometheus `promtool test rules` YAML Parser & Executor.
/// Parses real Prometheus rule files (`groups` / `rules`) and unit-test YAML
/// files (`evaluation_interval`, `input_series`, `promql_expr_test`,
/// `alert_rule_test`) with zero external dependencies, then executes them
/// end-to-end against `moonpromql`'s TSDB, evaluator, and alert state machine.

///|
#derive(Eq, Debug)
pub(all) struct YamlAlertExpectation {
  alertname : String
  eval_time_ms : Int64
  expected_count : Int32
  required_labels : Array[(String, String)]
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
      // Unescape basic double-quoted sequences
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
/// - `evaluation_interval: 1m`
/// - `interval: 1m`
/// - `groups:` -> `rules:` (`record:` / `alert:`, `expr:`, `for:`, `labels:`, `annotations:`)
/// - `input_series:` (`series:`, `values:`)
/// - `promql_expr_test:` (`expr:`, `eval_time:`, `exp_samples:` -> `labels:`, `value:`)
/// - `alert_rule_test:` (`eval_time:`, `alertname:`, `exp_alerts:` -> `exp_labels:`)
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
  let mut series_interval_ms = 60000L
  let recording_rules : Array[RecordingRule] = []
  let alert_rules : Array[AlertRule] = []
  let input_series : Array[String] = []
  let expr_tests : Array[ExprTestCase] = []
  let alert_tests : Array[YamlAlertExpectation] = []

  // Section state machine
  let mut section = "" // "rules" | "input_series" | "promql_expr_test" | "alert_rule_test"
  let mut sub_map = "" // "labels" | "annotations" | "exp_labels"
  let mut sub_map_indent = 0

  // Working buffers for current list item
  let mut cur_record = ""
  let mut cur_alert = ""
  let mut cur_expr = ""
  let mut cur_for_ms = 0L
  let mut cur_labels : Array[(String, String)] = []
  let mut cur_annotations : Array[(String, String)] = []

  let mut cur_series = ""
  let mut cur_values = ""

  let mut cur_test_expr = ""
  let mut cur_test_time = 0L
  let mut cur_exp_samples : Array[ExpectedSample] = []
  let mut cur_sample_labels = ""
  let mut cur_sample_has_val = false
  let mut cur_sample_val = 0.0

  let mut cur_at_time = 0L
  let mut cur_at_name = ""
  let mut cur_at_count = 0
  let mut cur_at_labels : Array[(String, String)] = []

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
    if cur_series != "" && cur_values != "" {
      input_series.push(cur_series + " " + cur_values)
    }
    cur_series = ""
    cur_values = ""
  }

  fn flush_sample() -> Unit {
    if cur_sample_labels != "" && cur_sample_has_val {
      cur_exp_samples.push({
        labels_prom: cur_sample_labels,
        value: cur_sample_val,
      })
    }
    cur_sample_labels = ""
    cur_sample_has_val = false
    cur_sample_val = 0.0
  }

  fn flush_expr_test() -> Unit {
    flush_sample()
    if cur_test_expr != "" {
      expr_tests.push({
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

  fn flush_alert_test() -> Unit {
    if cur_at_name != "" {
      alert_tests.push({
        alertname: cur_at_name,
        eval_time_ms: cur_at_time,
        expected_count: cur_at_count,
        required_labels: cur_at_labels.copy(),
      })
    }
    cur_at_name = ""
    cur_at_time = 0L
    cur_at_count = 0
    cur_at_labels = []
  }

  fn flush_all() -> Unit {
    flush_rule()
    flush_series()
    flush_expr_test()
    flush_alert_test()
  }

  for i = 0; i < lines.length(); i = i + 1 {
    let (indent, text) = lines[i]

    // Close nested map when indentation drops
    if sub_map != "" && indent <= sub_map_indent {
      sub_map = ""
    }

    // Handle nested key: value inside labels / annotations / exp_labels
    if sub_map != "" && !text.has_prefix("- ") {
      match split_kv(text) {
        Some((k, v)) => {
          let pair = (unquote_yaml_scalar(k), unquote_yaml_scalar(v))
          if sub_map == "labels" {
            cur_labels.push(pair)
          } else if sub_map == "annotations" {
            cur_annotations.push(pair)
          } else if sub_map == "exp_labels" {
            cur_at_labels.push(pair)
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
        // Top-level or section headers
        if key == "evaluation_interval" {
          eval_interval_ms = parse_duration_str(val)
          continue
        }
        if key == "interval" {
          series_interval_ms = parse_duration_str(val)
          continue
        }
        if key == "rules" && val == "" {
          flush_all()
          section = "rules"
          continue
        }
        if key == "input_series" && val == "" {
          flush_all()
          section = "input_series"
          continue
        }
        if key == "promql_expr_test" && val == "" {
          flush_all()
          section = "promql_expr_test"
          continue
        }
        if key == "alert_rule_test" && val == "" {
          flush_all()
          section = "alert_rule_test"
          continue
        }
        if key == "groups" || key == "tests" || key == "rule_files" {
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
              sub_map_indent = indent
            } else {
              cur_labels = parse_inline_label_map(val)
            }
          } else if key == "annotations" {
            if val == "" {
              sub_map = "annotations"
              sub_map_indent = indent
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
          }
        } else if section == "promql_expr_test" {
          if key == "exp_samples" && val == "" {
            continue
          }
          if key == "expr" {
            if is_item || cur_test_expr != "" {
              flush_expr_test()
            }
            cur_test_expr = val
          } else if key == "eval_time" {
            cur_test_time = parse_duration_str(val)
          } else if key == "labels" {
            if is_item {
              flush_sample()
            }
            cur_sample_labels = val
          } else if key == "value" {
            cur_sample_val = parse_float_str(val, 0)
            cur_sample_has_val = true
          }
        } else if section == "alert_rule_test" {
          if key == "exp_alerts" {
            if val == "[]" {
              cur_at_count = 0
            }
            continue
          }
          if key == "eval_time" {
            if is_item || cur_at_name != "" {
              flush_alert_test()
            }
            cur_at_time = parse_duration_str(val)
          } else if key == "alertname" {
            cur_at_name = val
          } else if key == "exp_labels" {
            if is_item {
              cur_at_count = cur_at_count + 1
            } else if cur_at_count == 0 {
              cur_at_count = 1
            }
            if val == "" {
              sub_map = "exp_labels"
              sub_map_indent = indent
            } else {
              let pairs = parse_inline_label_map(val)
              for k = 0; k < pairs.length(); k = k + 1 {
                cur_at_labels.push(pairs[k])
              }
            }
          }
        }
      }
      None => ()
    }
  }

  flush_all()
  {
    evaluation_interval_ms: eval_interval_ms,
    series_interval_ms,
    recording_rules,
    alert_rules,
    input_series,
    expr_tests,
    alert_tests,
  }
}

///|
/// Parse and execute a complete `promtool test rules` YAML specification,
/// returning a detailed pass/fail `RuleTestReport`.
pub fn run_promtool_yaml(
  suite_name : String,
  yaml_text : String,
) -> RuleTestReport raise {
  let suite = parse_promtool_yaml(yaml_text)
  let alert_cases : Array[AlertTestCase] = []
  for i = 0; i < suite.alert_tests.length(); i = i + 1 {
    let at = suite.alert_tests[i]
    alert_cases.push({
      eval_time_ms: at.eval_time_ms,
      alertname: at.alertname,
      expected_firing_count: at.expected_count,
    })
  }
  let spec : RuleTestSpec = {
    name: suite_name,
    interval_ms: suite.series_interval_ms,
    input_series: suite.input_series,
    recording_rules: suite.recording_rules,
    alert_rules: suite.alert_rules,
    expr_tests: suite.expr_tests,
    alert_tests: alert_cases,
  }
  let base_report = run_rule_test_spec(spec)

  // Also verify required alert labels on firing instances if specified
  let db = Tsdb::new()
  for i = 0; i < suite.input_series.length(); i = i + 1 {
    db.load_prom_series(suite.series_interval_ms, suite.input_series[i])
  }
  let mut max_ts = 0L
  for i = 0; i < suite.alert_tests.length(); i = i + 1 {
    if suite.alert_tests[i].eval_time_ms > max_ts {
      max_ts = suite.alert_tests[i].eval_time_ms
    }
  }
  if suite.recording_rules.length() > 0 {
    let _ = eval_recording_rules(
      db,
      suite_name,
      suite.recording_rules,
      0L,
      max_ts,
      suite.evaluation_interval_ms,
    )
  }
  let failures = base_report.failures.copy()
  let mut passed = base_report.passed
  let mut failed = base_report.failed
  if suite.alert_tests.length() > 0 {
    let snaps = eval_alert_rules(
      db,
      suite.alert_rules,
      0L,
      max_ts,
      suite.evaluation_interval_ms,
    )
    for i = 0; i < suite.alert_tests.length(); i = i + 1 {
      let at = suite.alert_tests[i]
      if at.required_labels.length() == 0 {
        continue
      }
      let mut all_matched = false
      for s = 0; s < snaps.length(); s = s + 1 {
        if snaps[s].ts_ms == at.eval_time_ms {
          for f = 0; f < snaps[s].firing.length(); f = f + 1 {
            let inst = snaps[s].firing[f]
            if inst.rule_name == at.alertname {
              let mut lbl_ok = true
              for k = 0; k < at.required_labels.length(); k = k + 1 {
                if inst.labels.get(at.required_labels[k].0) !=
                  at.required_labels[k].1 {
                  lbl_ok = false
                  break
                }
              }
              if lbl_ok {
                all_matched = true
                break
              }
            }
          }
        }
      }
      if all_matched {
        passed = passed + 1
      } else {
        failed = failed + 1
        failures.push(
          "alert '" +
          at.alertname +
          "' at " +
          format_duration(at.eval_time_ms) +
          ": expected labels did not match",
        )
      }
    }
  }
  { spec_name: suite_name, passed, failed, failures, }
}
