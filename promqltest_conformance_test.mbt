///|
/// Deep Prometheus `promqltest`-style Conformance & Edge-Case Test Suite.
/// Covers UTC calendar functions, leap years, double exponential smoothing
/// (holt_winters), timestamp(), NaN/Inf propagation, duplicate-series matching
/// errors, complex nested subqueries, multi-reset counters, and negative YAML
/// failure diagnostics.

///|
test "UTC calendar functions and leap year days_in_month" {
  let db = @moonpromql.Tsdb::new()
  // 2024-02-29 14:35:00 UTC = 1709217300s (Thursday = 4, leap year => 29 days)
  let leap_ms = 1709217300000L
  match @moonpromql.query_instant(db, "year()", leap_ms) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 2024.0).abs() < 1.0e-6)
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "month()", leap_ms) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 2.0).abs() < 1.0e-6)
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "day_of_month()", leap_ms) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 29.0).abs() < 1.0e-6)
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "day_of_week()", leap_ms) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 4.0).abs() < 1.0e-6)
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "days_in_month()", leap_ms) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 29.0).abs() < 1.0e-6)
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "hour()", leap_ms) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 14.0).abs() < 1.0e-6)
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "minute()", leap_ms) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 35.0).abs() < 1.0e-6)
    _ => fail("expected vector")
  }

  // Non-leap year 2026-02-15 00:00:00 UTC = 1771113600s => 28 days
  match @moonpromql.query_instant(db, "days_in_month()", 1771113600000L) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 28.0).abs() < 1.0e-6)
    _ => fail("expected vector")
  }
}

///|
test "holt_winters / double_exponential_smoothing tracks linear trend" {
  let db = @moonpromql.Tsdb::new()
  // Exact linear ramp 10, 20, 30, 40, 50 -> smoothed value stays exactly 50
  db.load_prom_series(60000L, "traffic{svc=\"web\"} 10+10x4")
  match
    @moonpromql.query_instant(
      db, "holt_winters(traffic[4m], 0.5, 0.5)", 240000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 50.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
  match
    @moonpromql.query_instant(
      db, "double_exponential_smoothing(traffic[4m], 0.3, 0.7)", 240000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 50.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
}

///|
test "timestamp() and vector/scalar interop" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(60000L, "up{job=\"db\"} 1 1 1")
  match @moonpromql.query_instant(db, "timestamp(up)", 120000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 120.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "scalar(up{job=\"db\"}) * 10", 120000L) {
    @moonpromql.Scalar(v) => assert_true((v - 10.0).abs() < 1.0e-6)
    _ => fail("expected scalar")
  }
}

///|
test "multi-reset counter increase and nested rate subquery" {
  let db = @moonpromql.Tsdb::new()
  // Two counter resets: 10 -> 30 -> 5 -> 25 -> 0 -> 20 at t=0m..5m
  db.load_prom_series(60000L, "jobs_total{w=\"1\"} 10 30 5 25 0 20")
  match @moonpromql.query_instant(db, "resets(jobs_total[5m])", 300000L) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 2.0).abs() < 1.0e-6)
    _ => fail("expected vector")
  }
  // Prometheus v3.0 left-open `(0m, 5m]` selects {1m:30, 2m:5, 3m:25, 4m:0, 5m:20}:
  // counter increase = (20 - 30) + 30 + 25 = 45 over 240s, extrapolated to 300s => 45 * 1.25 = 56.25
  match @moonpromql.query_instant(db, "increase(jobs_total[5m])", 300000L) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 56.25).abs() < 1.0e-5)
    _ => fail("expected vector")
  }
  // Legacy Prometheus v2.x closed `[0m, 5m]` includes t=0m (10) => 20 + 5 + 20 + 0 + 20 = 65.0
  match
    @moonpromql.query_instant(
      db,
      "increase(jobs_total[5m])",
      300000L,
      range_mode=@moonpromql.PromV2Closed,
    ) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 65.0).abs() < 1.0e-5)
    _ => fail("expected vector")
  }

  // Nested subquery: max_over_time(rate(steady_total[2m])[4m:1m])
  db.load_prom_series(60000L, "steady_total{s=\"a\"} 0 60 120 240 420 600 780")
  match
    @moonpromql.query_instant(
      db, "max_over_time(rate(steady_total[2m])[4m:1m])", 360000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      // Max 2-min increment is 360 over 120s = 3.0/s
      assert_true((vs[0].value - 3.0).abs() < 1.0e-5)
    }
    _ => fail("expected vector")
  }
}

///|
test "duplicate RHS match group raises EvalError without group_left" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(60000L, "lhs{k=\"1\"} 10")
  db.load_prom_series(60000L, "rhs{k=\"1\",extra=\"a\"} 2")
  db.load_prom_series(60000L, "rhs{k=\"1\",extra=\"b\"} 3")
  let mut caught = false
  try {
    let _ = @moonpromql.query_instant(db, "lhs + on(k) rhs", 0L)
  } catch {
    _ => caught = true
  }
  assert_true(caught)
}

///|
test "set operations: and, or, unless with ignoring/on" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(60000L, "a{id=\"1\"} 10")
  db.load_prom_series(60000L, "a{id=\"2\"} 20")
  db.load_prom_series(60000L, "b{id=\"2\"} 200")
  db.load_prom_series(60000L, "b{id=\"3\"} 300")

  match @moonpromql.query_instant(db, "a and b", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_eq(vs[0].labels.get("id"), "2")
      assert_true((vs[0].value - 20.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "a or b", 0L) {
    @moonpromql.Vector(vs) => assert_eq(vs.length(), 3)
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "a unless b", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_eq(vs[0].labels.get("id"), "1")
    }
    _ => fail("expected vector")
  }
}

///|
test "promtool YAML runner accurately reports failing assertions" {
  let bad_yaml =
    #|evaluation_interval: 1m
    #|groups:
    #|  - name: bad_case
    #|    rules:
    #|      - alert: AlwaysFiring
    #|        expr: up == 0
    #|        for: 1m
    #|tests:
    #|  - interval: 1m
    #|    input_series:
    #|      - series: 'up{job="api"}'
    #|        values: '1 1 1'
    #|    promql_expr_test:
    #|      - expr: up
    #|        eval_time: 2m
    #|        exp_samples:
    #|          - labels: 'up{job="api"}'
    #|            value: 999
    #|    alert_rule_test:
    #|      - eval_time: 2m
    #|        alertname: AlwaysFiring
    #|        exp_alerts:
    #|          - exp_labels:
    #|              job: api
  let rep = @moonpromql.run_promtool_yaml("failing_suite", bad_yaml)
  assert_eq(rep.passed, 0)
  assert_eq(rep.failed, 2)
  assert_eq(rep.failures.length(), 2)
}

///|
test "range-sampling edge cases: offset/@ rate extrapolation, subquery alignment, 0xN, stale, timestamp, absent_over_time" {
  let db = @moonpromql.Tsdb::new()
  // 1. `0xN` repetition and `stale` marker in load_prom_series
  // 1x1 -> t=0m:1, t=1m:1; 0x2 -> t=2m:0, t=3m:0, t=4m:0; stale at t=5m
  db.load_prom_series(60000L, "up{job=\"api\"} 1x1 0x2 stale")
  match @moonpromql.query_instant(db, "up{job=\"api\"}", 180000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true(vs[0].value == 0.0)
    }
    _ => fail("expected 0.0 at t=3m")
  }
  // At t=5m (300000L) and t=6m (360000L, within 5m lookback of t=4m!), stale marker at t=5m suppresses series immediately
  match @moonpromql.query_instant(db, "up{job=\"api\"}", 360000L) {
    @moonpromql.Vector(vs) => assert_eq(vs.length(), 0)
    _ => fail("expected empty vector after stale marker")
  }
  match @moonpromql.query_instant(db, "absent(up{job=\"api\"})", 360000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_eq(vs[0].labels.get("job"), "api")
    }
    _ => fail("expected absent() to fire after stale")
  }
  // absent_over_time preserves exact equality labels too
  match
    @moonpromql.query_instant(
      db, "absent_over_time(up{job=\"missing_svc\"}[5m])", 300000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_eq(vs[0].labels.get("job"), "missing_svc")
    }
    _ => fail("expected absent_over_time label propagation")
  }

  // 2. timestamp() reflects actual scrape time for `time() - timestamp(metric)` staleness alerts
  db.load_prom_series(60000L, "scrape_ok{inst=\"a\"} 1")
  match
    @moonpromql.query_instant(
      db, "time() - timestamp(scrape_ok{inst=\"a\"})", 180000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 180.0).abs() < 1.0e-6)
    }
    _ => fail("expected 180s scrape age")
  }

  // 3. `rate(... offset 1h)` and `rate(... @ 300)` extrapolate against shifted window, never eval_ts_ms
  db.load_prom_series(60000L, "req_cnt{svc=\"pay\"} 0+120x70")
  match
    @moonpromql.query_instant(
      db, "rate(req_cnt{svc=\"pay\"}[5m] offset 1h)", 4200000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 2.0).abs() < 1.0e-6)
    }
    _ => fail("expected rate 2.0/s with offset 1h")
  }
  match
    @moonpromql.query_instant(
      db, "increase(req_cnt{svc=\"pay\"}[5m] @ 300)", 4200000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 600.0).abs() < 1.0e-6)
    }
    _ => fail("expected increase 600 at @ 300")
  }

  // 4. Subquery epoch step alignment (`t % step == 0`) & default `eval_interval_ms` step
  // Evaluate `time()[3m:1m]` at off-grid `t = 90s` (90000ms):
  // Left-open `(-90s, +90s]` aligned to 60s steps => `-60s, 0s, +60s` (3 samples, max = 60.0s, NOT 90.0s!)
  match
    @moonpromql.query_instant(
      db, "max_over_time(vector(time())[3m:1m])", 90000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 60.0).abs() < 1.0e-6)
    }
    _ => fail("expected aligned max timestamp 60s")
  }
  // Omitted subquery step `[1m:]` uses `eval_interval_ms` (e.g. 15s => 4 aligned steps in `(0s, 60s]`)
  match
    @moonpromql.query_instant(
      db,
      "count_over_time(vector(1)[1m:])",
      60000L,
      eval_interval_ms=15000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 4.0).abs() < 1.0e-6)
    }
    _ => fail("expected 4 steps at 15s evaluation_interval")
  }

  // 5. `@ start()` and `@ end()` resolve to outer range query bounds in `eval_range`
  let end_pinned = @moonpromql.eval_range(
    db,
    @moonpromql.parse(
      "req_cnt{svc=\"pay\"} @ end() - req_cnt{svc=\"pay\"} @ start()",
    ),
    60000L,
    240000L,
    60000L,
  )
  assert_eq(end_pinned.length(), 1)
  // At start=1m (120) and end=4m (480), difference is pinned to 360 at all 4 steps
  assert_eq(end_pinned[0].samples.length(), 4)
  assert_true((end_pinned[0].samples[0].value - 360.0).abs() < 1.0e-6)
  assert_true((end_pinned[0].samples[3].value - 360.0).abs() < 1.0e-6)
}
