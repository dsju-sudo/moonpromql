///|
/// Prometheus Recording Rules Engine:
/// Evaluates ordered recording rule groups over [start_ms, end_ms] at step_ms
/// intervals and materializes derived metrics back into the in-memory TSDB so
/// downstream recording rules and alerting rules can reference them.

///|
#derive(Eq, Debug)
pub(all) struct RecordingRule {
  record : String
  expr_str : String
  labels : Array[(String, String)]
}

///|
#derive(Eq, Debug)
pub(all) struct RuleGroupResult {
  group_name : String
  rules_evaluated : Int32
  samples_written : Int32
}

///|
/// Evaluate a sequence of recording rules across [start_ms, end_ms] at step_ms,
/// writing each rule's materialized output series back into `tsdb` sequentially
/// so later rules can depend on earlier recording rules.
pub fn eval_recording_rules(
  tsdb : Tsdb,
  group_name : String,
  rules : Array[RecordingRule],
  start_ms : Int64,
  end_ms : Int64,
  step_ms : Int64,
  lookback_ms~ : Int64 = 300000L,
  range_mode~ : RangeMode = PromV3LeftOpen,
) -> RuleGroupResult raise {
  let mut total_written = 0
  for r = 0; r < rules.length(); r = r + 1 {
    let rule = rules[r]
    let ast = parse(rule.expr_str)
    let series_list = eval_range(
      tsdb,
      ast,
      start_ms,
      end_ms,
      step_ms,
      lookback_ms~,
      eval_interval_ms=step_ms,
      range_mode~,
    )
    for i = 0; i < series_list.length(); i = i + 1 {
      let s = series_list[i]
      let mut lbls = s.labels.set("__name__", rule.record)
      for k = 0; k < rule.labels.length(); k = k + 1 {
        lbls = lbls.set(rule.labels[k].0, rule.labels[k].1)
      }
      tsdb.add_series(lbls, s.samples)
      total_written = total_written + s.samples.length()
    }
  }
  {
    group_name,
    rules_evaluated: rules.length(),
    samples_written: total_written,
  }
}
