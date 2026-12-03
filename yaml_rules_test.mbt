///|
/// End-to-end tests for pure-MoonBit `promtool test rules` YAML parser & executor.

///|
test "parse and execute full promtool test rules YAML specification" {
  let yaml =
    #|evaluation_interval: 1m
    #|groups:
    #|  - name: slo_alerts
    #|    rules:
    #|      - record: job:http_err_ratio:rate5m
    #|        expr: sum by (job) (rate(http_requests_total{code="500"}[5m])) / sum by (job) (rate(http_requests_total[5m]))
    #|      - alert: HighErrorRatio
    #|        expr: job:http_err_ratio:rate5m > 0.1
    #|        for: 2m
    #|        labels:
    #|          severity: critical
    #|          team: sre
    #|        annotations:
    #|          summary: "5xx error ratio above 10%"
    #|
    #|tests:
    #|  - interval: 1m
    #|    input_series:
    #|      - series: 'http_requests_total{job="checkout", code="200"}'
    #|        values: '0+80x10'
    #|      - series: 'http_requests_total{job="checkout", code="500"}'
    #|        values: '0+20x10'
    #|    promql_expr_test:
    #|      - expr: job:http_err_ratio:rate5m
    #|        eval_time: 10m
    #|        exp_samples:
    #|          - labels: 'job:http_err_ratio:rate5m{job="checkout"}'
    #|            value: 0.2
    #|    alert_rule_test:
    #|      - eval_time: 1m
    #|        alertname: HighErrorRatio
    #|        exp_alerts: []
    #|      - eval_time: 10m
    #|        alertname: HighErrorRatio
    #|        exp_alerts:
    #|          - exp_labels:
    #|              severity: critical
    #|              team: sre
    #|              job: checkout
  let report = @moonpromql.run_promtool_yaml("checkout_slo", yaml)
  assert_eq(report.failed, 0)
  assert_eq(report.passed, 4)
}
