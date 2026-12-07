///|
/// End-to-end tests for pure-MoonBit `promtool test rules` YAML parser & executor,
/// including unified time-series verification of range evaluation + `for:` alerting
/// and `interval` vs `evaluation_interval` decoupling.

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
    #|          summary: "5xx error ratio above 10% on {{ $labels.job }}"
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
    #|      - alertname: HighErrorRatio
    #|        eval_time: 1m
    #|        exp_alerts: []
    #|      - alertname: HighErrorRatio
    #|        eval_time: 10m
    #|        exp_alerts:
    #|          - exp_labels:
    #|              severity: critical
    #|              team: sre
    #|              job: checkout
    #|            exp_annotations:
    #|              summary: "5xx error ratio above 10% on checkout"
  let report = @moonpromql.run_promtool_yaml("checkout_slo", yaml)
  assert_eq(report.failed, 0)
  assert_eq(report.passed, 3)
}

///|
test "unified time-series dataset verifies both eval_range and for:2m alert transitions (Prometheus v3.0)" {
  // Exact same 9-point time series (`t = 0m..8m`, `interval = 1m`, `evaluation_interval = 1m`)
  // used in README.md & COMPATIBILITY.md:
  //   0m->1m: 5% err | 1m->2m: 5% err | 2m->3m: 20% spike | 3m->4m: 5% recovery!
  //   4m->5m: 20%    | 5m->6m: 20%    | 6m->7m: 20%       | 7m->8m: 5% recovery!
  let s200 = "http_requests_total{job=\"checkout\",code=\"200\"} 1000 1095 1190 1270 1365 1445 1525 1605 1700"
  let s500 = "http_requests_total{job=\"checkout\",code=\"500\"} 100 105 110 130 135 155 175 195 200"

  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(60000L, s200)
  db.load_prom_series(60000L, s500)

  let rec_rules : Array[@moonpromql.RecordingRule] = [
    {
      record: "job:http_err_ratio:rate2m",
      expr_str: "sum by (job) (rate(http_requests_total{code=\"500\"}[2m])) / sum by (job) (rate(http_requests_total[2m]))",
      labels: [],
    },
  ]
  let _ = @moonpromql.eval_recording_rules(
    db, "checkout_slo", rec_rules, 0L, 480000L, 60000L,
  )

  // 1. Verify range evaluation (`eval_range`) across 0m..8m at step=1m
  let ratio_ast = @moonpromql.parse("job:http_err_ratio:rate2m")
  let matrix = @moonpromql.eval_range(db, ratio_ast, 0L, 480000L, 60000L)
  assert_eq(matrix.length(), 1)
  // t=0m has only 1 sample in (-2m, 0m], so 8 samples are emitted at t=1m..8m:
  let pts = matrix[0].samples
  assert_eq(pts.length(), 8)
  let expected_ratios = [0.05, 0.05, 0.20, 0.05, 0.20, 0.20, 0.20, 0.05]
  for i = 0; i < 8; i = i + 1 {
    assert_eq(pts[i].ts_ms, ((i + 1) * 60000).to_int64())
    assert_true((pts[i].value - expected_ratios[i]).abs() < 1.0e-6)
  }

  // 2. Verify `for: 2m` alert state transitions on the EXACT SAME TSDB:
  //    t=0m..2m: Inactive
  //    t=3m:     Pending (active_since=3m, 20% > 10%)
  //    t=4m:     Inactive (left-open (2m,4m] = {3m:30, 4m:35} => 5% <= 10%, resets active_since!)
  //    t=5m:     Pending (active_since=5m, elapsed 0m < 2m)
  //    t=6m:     Pending (active_since=5m, elapsed 1m < 2m)
  //    t=7m:     FIRING  (active_since=5m, elapsed 2m >= 2m)
  //    t=8m:     Inactive (5% <= 10%, resolved)
  let alert_rules : Array[@moonpromql.AlertRule] = [
    {
      name: "CheckoutHighErrorRatio",
      expr_str: "job:http_err_ratio:rate2m > 0.10",
      for_ms: 120000L,
      labels: [("severity", "critical")],
      annotations: [("summary", "Error ratio > 10% on {{ $labels.job }}")],
    },
  ]
  let snaps = @moonpromql.eval_alert_rules(db, alert_rules, 0L, 480000L, 60000L)
  assert_eq(snaps.length(), 9)
  // 0m, 1m, 2m: Inactive
  assert_eq(snaps[0].pending.length() + snaps[0].firing.length(), 0)
  assert_eq(snaps[1].pending.length() + snaps[1].firing.length(), 0)
  assert_eq(snaps[2].pending.length() + snaps[2].firing.length(), 0)
  // 3m: Pending (since 3m)
  assert_eq(snaps[3].pending.length(), 1)
  assert_eq(snaps[3].firing.length(), 0)
  assert_eq(snaps[3].pending[0].active_since_ms, 180000L)
  // 4m: Inactive (reset!)
  assert_eq(snaps[4].pending.length(), 0)
  assert_eq(snaps[4].firing.length(), 0)
  // 5m: Pending (fresh since 5m)
  assert_eq(snaps[5].pending.length(), 1)
  assert_eq(snaps[5].firing.length(), 0)
  assert_eq(snaps[5].pending[0].active_since_ms, 300000L)
  // 6m: Pending (since 5m)
  assert_eq(snaps[6].pending.length(), 1)
  assert_eq(snaps[6].firing.length(), 0)
  assert_eq(snaps[6].pending[0].active_since_ms, 300000L)
  // 7m: FIRING (7m - 5m == 2m >= for:2m)
  assert_eq(snaps[7].pending.length(), 0)
  assert_eq(snaps[7].firing.length(), 1)
  assert_eq(snaps[7].firing[0].active_since_ms, 300000L)
  assert_eq(
    snaps[7].firing[0].annotations.get("summary"),
    "Error ratio > 10% on checkout",
  )
  // 8m: Inactive (resolved)
  assert_eq(snaps[8].pending.length(), 0)
  assert_eq(snaps[8].firing.length(), 0)

  // 3. Also verify end-to-end via `promtool test rules` YAML on the exact same series!
  let unified_yaml =
    #|evaluation_interval: 1m
    #|groups:
    #|  - name: checkout_slo
    #|    rules:
    #|      - record: job:http_err_ratio:rate2m
    #|        expr: sum by (job) (rate(http_requests_total{code="500"}[2m])) / sum by (job) (rate(http_requests_total[2m]))
    #|      - alert: CheckoutHighErrorRatio
    #|        expr: job:http_err_ratio:rate2m > 0.10
    #|        for: 2m
    #|        labels:
    #|          severity: critical
    #|        annotations:
    #|          summary: "Error ratio > 10% on {{ $labels.job }}"
    #|tests:
    #|  - interval: 1m
    #|    input_series:
    #|      - series: 'http_requests_total{job="checkout", code="200"}'
    #|        values: '1000 1095 1190 1270 1365 1445 1525 1605 1700'
    #|      - series: 'http_requests_total{job="checkout", code="500"}'
    #|        values: '100 105 110 130 135 155 175 195 200'
    #|    promql_expr_test:
    #|      - expr: job:http_err_ratio:rate2m
    #|        eval_time: 4m
    #|        exp_samples:
    #|          - labels: 'job:http_err_ratio:rate2m{job="checkout"}'
    #|            value: 0.05
    #|      - expr: 'ALERTS{alertname="CheckoutHighErrorRatio", alertstate="pending"}'
    #|        eval_time: 5m
    #|        exp_samples:
    #|          - labels: 'ALERTS{alertname="CheckoutHighErrorRatio", alertstate="pending", job="checkout", severity="critical"}'
    #|            value: 1
    #|      - expr: job:http_err_ratio:rate2m
    #|        eval_time: 7m
    #|        exp_samples:
    #|          - labels: 'job:http_err_ratio:rate2m{job="checkout"}'
    #|            value: 0.20
    #|    alert_rule_test:
    #|      - alertname: CheckoutHighErrorRatio
    #|        eval_time: 5m
    #|        exp_alerts: []
    #|      - alertname: CheckoutHighErrorRatio
    #|        eval_time: 6m
    #|        exp_alerts: []
    #|      - alertname: CheckoutHighErrorRatio
    #|        eval_time: 7m
    #|        exp_alerts:
    #|          - exp_labels:
    #|              job: checkout
    #|              severity: critical
    #|            exp_annotations:
    #|              summary: "Error ratio > 10% on checkout"
    #|      - alertname: CheckoutHighErrorRatio
    #|        eval_time: 8m
    #|        exp_alerts: []
  let rep = @moonpromql.run_promtool_yaml("unified_walkthrough", unified_yaml)
  assert_eq(rep.failed, 0)
  assert_eq(rep.passed, 7)
}

///|
test "decoupled 15s scrape interval vs 1m evaluation_interval and multi-instance exp_alerts" {
  let yaml =
    #|evaluation_interval: 1m
    #|groups:
    #|  - name: infra
    #|    rules:
    #|      - alert: HighCpu
    #|        expr: cpu_load > 0.8
    #|        for: 1m
    #|        labels:
    #|          severity: warning
    #|tests:
    #|  - interval: 15s
    #|    input_series:
    #|      # Spike only at t=15s,30s,45s (recovers to 0.2 at t=60s) -> NEVER seen on 1m rule ticks!
    #|      - series: 'cpu_load{host="n1", role="transient"}'
    #|        values: '0.2 0.9 0.9 0.9 0.2 0.2 0.2 0.2 0.2'
    #|      # Sustained > 0.8 at t=60s (index 4) and t=120s (index 8) -> Pending at 1m, Firing at 2m!
    #|      - series: 'cpu_load{host="n2", role="sustained"}'
    #|        values: '0.2 0.2 0.2 0.2 0.9 0.9 0.9 0.9 0.9'
    #|      - series: 'cpu_load{host="n3", role="sustained"}'
    #|        values: '0.2 0.2 0.2 0.2 0.85 0.85 0.85 0.85 0.85'
    #|    promql_expr_test:
    #|      # Label order `{role="sustained",host="n2"}` intentionally non-alphabetical!
    #|      - eval_time: 2m
    #|        expr: cpu_load{host="n2"}
    #|        exp_samples:
    #|          - value: 0.9
    #|            labels: 'cpu_load{role="sustained",host="n2"}'
    #|    alert_rule_test:
    #|      - alertname: HighCpu
    #|        eval_time: 1m
    #|        exp_alerts: []
    #|      - alertname: HighCpu
    #|        eval_time: 2m30s
    #|        exp_alerts:
    #|          - exp_labels:
    #|              host: n2
    #|              role: sustained
    #|              severity: warning
    #|          - exp_labels:
    #|              host: n3
    #|              role: sustained
    #|              severity: warning
  let rep = @moonpromql.run_promtool_yaml("decoupled_intervals", yaml)
  assert_eq(rep.failed, 0)
  assert_eq(rep.passed, 3)
}
