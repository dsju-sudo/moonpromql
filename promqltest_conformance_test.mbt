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
  // Two counter resets: 10 -> 30 -> 5 -> 25 -> 0 -> 20
  // Deltas: +20 + 5 + 20 + 0 + 20 = 65
  db.load_prom_series(60000L, "jobs_total{w=\"1\"} 10 30 5 25 0 20")
  match @moonpromql.query_instant(db, "resets(jobs_total[5m])", 300000L) {
    @moonpromql.Vector(vs) => assert_true((vs[0].value - 2.0).abs() < 1.0e-6)
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "increase(jobs_total[5m])", 300000L) {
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
  assert_true(rep.failed >= 2)
  assert_true(rep.failures.length() >= 2)
}
