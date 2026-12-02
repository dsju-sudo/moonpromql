///|
/// Tests for the declarative `promtool test rules`-style runner.

///|
test "offline rule test runner verifies recording rules and alerts end-to-end" {
  let spec : @moonpromql.RuleTestSpec = {
    name: "api_slo_test_suite",
    interval_ms: 60000L,
    input_series: [
      "http_requests_total{job=\"api\",code=\"200\"} 0+80x10", "http_requests_total{job=\"api\",code=\"500\"} 0+20x10",
    ],
    recording_rules: [
      {
        record: "job:error_ratio:rate5m",
        expr_str: "sum by (job) (rate(http_requests_total{code=\"500\"}[5m])) / sum by (job) (rate(http_requests_total[5m]))",
        labels: [],
      },
    ],
    alert_rules: [
      {
        name: "ApiErrorBudgetBurn",
        expr_str: "job:error_ratio:rate5m > 0.1",
        for_ms: 120000L,
        labels: [("severity", "critical")],
        annotations: [],
      },
    ],
    expr_tests: [
      {
        expr: "job:error_ratio:rate5m",
        eval_time_ms: 600000L,
        expected: [
          { labels_prom: "job:error_ratio:rate5m{job=\"api\"}", value: 0.2, },
        ],
        tolerance: 1.0e-5,
      },
    ],
    alert_tests: [
      {
        eval_time_ms: 120000L,
        alertname: "ApiErrorBudgetBurn",
        expected_firing_count: 0,
      },
      {
        eval_time_ms: 600000L,
        alertname: "ApiErrorBudgetBurn",
        expected_firing_count: 1,
      },
    ],
  }

  let report = @moonpromql.run_rule_test_spec(spec)
  assert_eq(report.failed, 0)
  assert_eq(report.passed, 3)
}
