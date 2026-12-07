///|
/// Comprehensive Blackbox Test Suite for moonpromql
/// Covers Lexer, Pratt Parser, Formatter Round-Trip, RE2 Regex, TSDB,
/// Binary Vector Matching, Aggregations, Rate/Counter Resets, Histogram Quantile,
/// Subqueries, Static Linter, and Prometheus Alerting Rule State Machine.

///|
fn assert_approx(
  actual : Double,
  expected : Double,
  eps~ : Double = 1.0e-6,
) -> Unit raise {
  let diff = (actual - expected).abs()
  if diff > eps {
    fail("expected " + expected.to_string() + ", got " + actual.to_string())
  }
}

///|
test "duration parsing and formatting" {
  assert_eq(@moonpromql.parse_duration_str("5m"), 300000L)
  assert_eq(@moonpromql.parse_duration_str("1h30m15s"), 5415000L)
  assert_eq(@moonpromql.parse_duration_str("500ms"), 500L)
  assert_eq(@moonpromql.parse_duration_str("2d"), 172800000L)
  assert_eq(@moonpromql.format_duration(5415000L), "1h30m15s")
}

///|
test "operator precedence and right-associative power" {
  let db = @moonpromql.Tsdb::new()
  // 2 + 3 * 4 = 14
  match @moonpromql.query_instant(db, "2 + 3 * 4", 0L) {
    @moonpromql.Scalar(v) => assert_approx(v, 14.0)
    _ => fail("expected scalar")
  }
  // 2 ^ 3 ^ 2 = 2 ^ 9 = 512 (right-associative!)
  match @moonpromql.query_instant(db, "2 ^ 3 ^ 2", 0L) {
    @moonpromql.Scalar(v) => assert_approx(v, 512.0)
    _ => fail("expected scalar")
  }
  // Unary minus & parentheses: -(2 + 3) * 4 = -20
  match @moonpromql.query_instant(db, "-(2 + 3) * 4", 0L) {
    @moonpromql.Scalar(v) => assert_approx(v, -20.0)
    _ => fail("expected scalar")
  }
}

///|
test "parser and formatter round-trip" {
  let q = "sum by (job, code) (rate(http_requests_total{job=~\"api|web\", code!=\"200\"}[5m] offset 1m))"
  let ast1 = @moonpromql.parse(q)
  let formatted = @moonpromql.format_expr(ast1)
  let ast2 = @moonpromql.parse(formatted)
  assert_eq(ast1, ast2)
}

///|
test "prometheus RE2 full-string regex and label_replace" {
  assert_true(@moonpromql.regex_full_match("5..", "503"))
  assert_false(@moonpromql.regex_full_match("5..", "200"))
  assert_false(@moonpromql.regex_full_match("5..", "5001")) // must be full-string anchored
  assert_true(
    @moonpromql.regex_full_match("api-(prod|staging)-[0-9]+", "api-prod-42"),
  )
  assert_eq(
    @moonpromql.regex_replace_full("([^:]+):[0-9]+", "10.0.0.1:8080", "$1"),
    Some("10.0.0.1"),
  )
}

///|
test "tsdb load_prom_series and instant selector with matchers" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(
    60000L, "http_requests_total{job=\"api\",code=\"200\"} 0+10x5",
  )
  db.load_prom_series(
    60000L, "http_requests_total{job=\"api\",code=\"500\"} 0+2x5",
  )
  db.load_prom_series(
    60000L, "http_requests_total{job=\"worker\",code=\"200\"} 100+5x5",
  )

  // At t = 5m (300000ms), api/200 = 50, api/500 = 10
  match
    @moonpromql.query_instant(
      db, "http_requests_total{job=\"api\", code=~\"5..\"}", 300000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 10.0)
      assert_eq(vs[0].labels.get("code"), "500")
    }
    _ => fail("expected vector")
  }
}

///|
test "offset and @ timestamp modifiers" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(60000L, "temp_c{room=\"a\"} 20+1x10")
  // At t=10m value is 30; offset 3m reads t=7m => 27
  match @moonpromql.query_instant(db, "temp_c offset 3m", 600000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 27.0)
    }
    _ => fail("expected vector")
  }
  // @ 240 reads t=4m => 24
  match @moonpromql.query_instant(db, "temp_c @ 240", 600000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 24.0)
    }
    _ => fail("expected vector")
  }
}

///|
test "rate, increase, and counter reset handling" {
  let db = @moonpromql.Tsdb::new()
  // Constant increment of 60 per 60s => rate = 1.0/sec, increase over 5m = 300
  db.load_prom_series(60000L, "reqs_total{job=\"steady\"} 0+60x10")
  match
    @moonpromql.query_instant(
      db, "rate(reqs_total{job=\"steady\"}[5m])", 600000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 1.0)
    }
    _ => fail("expected vector")
  }
  match
    @moonpromql.query_instant(
      db, "increase(reqs_total{job=\"steady\"}[5m])", 600000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 300.0)
    }
    _ => fail("expected vector")
  }

  // Counter reset: 100 -> 200 -> 50 -> 150 at t=0m, 1m, 2m, 3m
  db.load_prom_series(60000L, "reqs_total{job=\"restarted\"} 100 200 50 150")
  match
    @moonpromql.query_instant(
      db, "resets(reqs_total{job=\"restarted\"}[3m])", 180000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 1.0)
    }
    _ => fail("expected vector")
  }
  // Prometheus v3.0 left-open `(0m, 3m]` selects {1m:200, 2m:50, 3m:150} => increase 150 over 120s extrapolated to 180s = 225.0
  match
    @moonpromql.query_instant(
      db, "increase(reqs_total{job=\"restarted\"}[3m])", 180000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 225.0)
    }
    _ => fail("expected vector")
  }
  // Legacy Prometheus v2.x closed `[0m, 3m]` includes t=0m (100) => (200-100)+50+(150-50) = 250.0
  match
    @moonpromql.query_instant(
      db,
      "increase(reqs_total{job=\"restarted\"}[3m])",
      180000L,
      range_mode=@moonpromql.PromV2Closed,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 250.0)
    }
    _ => fail("expected vector")
  }
}

///|
test "aggregations by, without, topk, quantile, stddev" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(60000L, "latency_ms{svc=\"auth\",inst=\"1\"} 10")
  db.load_prom_series(60000L, "latency_ms{svc=\"auth\",inst=\"2\"} 20")
  db.load_prom_series(60000L, "latency_ms{svc=\"auth\",inst=\"3\"} 30")
  db.load_prom_series(60000L, "latency_ms{svc=\"pay\",inst=\"1\"} 100")

  // sum by (svc)
  match @moonpromql.query_instant(db, "sum by (svc) (latency_ms)", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 2)
      let mut auth_sum = 0.0
      let mut pay_sum = 0.0
      for i = 0; i < vs.length(); i = i + 1 {
        if vs[i].labels.get("svc") == "auth" {
          auth_sum = vs[i].value
        }
        if vs[i].labels.get("svc") == "pay" {
          pay_sum = vs[i].value
        }
      }
      assert_approx(auth_sum, 60.0)
      assert_approx(pay_sum, 100.0)
    }
    _ => fail("expected vector")
  }

  // avg without (inst)
  match
    @moonpromql.query_instant(
      db, "avg(latency_ms{svc=\"auth\"}) without (inst)", 0L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 20.0)
    }
    _ => fail("expected vector")
  }

  // topk(2, latency_ms) => 100, 30
  match @moonpromql.query_instant(db, "topk(2, latency_ms)", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 2)
      assert_approx(vs[0].value, 100.0)
      assert_approx(vs[1].value, 30.0)
    }
    _ => fail("expected vector")
  }

  // quantile(0.5, latency_ms{svc="auth"}) => 20
  match
    @moonpromql.query_instant(db, "quantile(0.5, latency_ms{svc=\"auth\"})", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 20.0)
    }
    _ => fail("expected vector")
  }
}

///|
test "binary vector matching: group_left, bool, and/or/unless" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(60000L, "pod_cpu{pod=\"p1\",node=\"n1\"} 0.8")
  db.load_prom_series(60000L, "pod_cpu{pod=\"p2\",node=\"n1\"} 0.4")
  db.load_prom_series(60000L, "node_info{node=\"n1\",zone=\"hz-a\"} 1")

  // Many-to-one enrichment via group_left(zone)
  match
    @moonpromql.query_instant(
      db, "pod_cpu * on(node) group_left(zone) node_info", 0L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 2)
      assert_eq(vs[0].labels.get("zone"), "hz-a")
      assert_eq(vs[1].labels.get("zone"), "hz-a")
    }
    _ => fail("expected vector")
  }

  // bool comparison modifier
  match @moonpromql.query_instant(db, "pod_cpu > bool 0.5", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 2)
      let mut sum_bool = 0.0
      for i = 0; i < vs.length(); i = i + 1 {
        sum_bool = sum_bool + vs[i].value
      }
      assert_approx(sum_bool, 1.0)
    }
    _ => fail("expected vector")
  }

  // unless set filtering
  match @moonpromql.query_instant(db, "pod_cpu unless (pod_cpu < 0.5)", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_eq(vs[0].labels.get("pod"), "p1")
    }
    _ => fail("expected vector")
  }
}

///|
test "histogram_quantile interpolation" {
  let db = @moonpromql.Tsdb::new()
  // 50 requests <= 0.1s, 90 <= 0.5s, 100 <= +Inf
  // p90 => exactly 0.5s; p70 => halfway between 0.1 and 0.5 => 0.3s
  db.load_prom_series(60000L, "http_dur_bucket{svc=\"web\",le=\"0.1\"} 50")
  db.load_prom_series(60000L, "http_dur_bucket{svc=\"web\",le=\"0.5\"} 90")
  db.load_prom_series(60000L, "http_dur_bucket{svc=\"web\",le=\"+Inf\"} 100")

  match
    @moonpromql.query_instant(
      db, "histogram_quantile(0.7, http_dur_bucket)", 0L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 0.3)
    }
    _ => fail("expected vector")
  }
  match
    @moonpromql.query_instant(
      db, "histogram_quantile(0.9, http_dur_bucket)", 0L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 0.5)
    }
    _ => fail("expected vector")
  }
}

///|
test "label_replace, label_join, absent, over_time and subqueries" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(
    60000L, "up{instance=\"10.0.0.1:9090\",env=\"prod\"} 1 1 0 1",
  )

  match
    @moonpromql.query_instant(
      db, "label_replace(up, \"host\", \"$1\", \"instance\", \"([^:]+):.*\")", 0L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_eq(vs[0].labels.get("host"), "10.0.0.1")
    }
    _ => fail("expected vector")
  }

  // Prometheus v3.0 left-open `(0m, 3m]` selects 3 samples {1m:1, 2m:0, 3m:1} => avg = 2/3
  match @moonpromql.query_instant(db, "avg_over_time(up[3m])", 180000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 2.0 / 3.0)
    }
    _ => fail("expected vector")
  }
  // Legacy Prometheus v2.x closed `[0m, 3m]` selects 4 samples {0m:1, 1m:1, 2m:0, 3m:1} => avg = 0.75
  match
    @moonpromql.query_instant(
      db,
      "avg_over_time(up[3m])",
      180000L,
      range_mode=@moonpromql.PromV2Closed,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 0.75)
    }
    _ => fail("expected vector")
  }

  // absent on nonexistent metric returns 1 with equality labels preserved
  match
    @moonpromql.query_instant(
      db, "absent(nonexistent_metric{job=\"billing\"})", 0L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 1.0)
      assert_eq(vs[0].labels.get("job"), "billing")
    }
    _ => fail("expected vector")
  }

  // Subquery: max_over_time(up[3m:1m])
  match @moonpromql.query_instant(db, "min_over_time(up[3m:1m])", 180000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_approx(vs[0].value, 0.0)
    }
    _ => fail("expected vector")
  }
}

///|
test "static linter detects production PromQL anti-patterns" {
  let f1 = @moonpromql.lint_query("http_requests_total{env=~\".*\"}")
  assert_true(f1.length() >= 2)

  let f2 = @moonpromql.lint_query(
    "histogram_quantile(0.99, sum by (job) (rate(req_bucket[30s])))",
  )
  let codes : Array[String] = []
  for i = 0; i < f2.length(); i = i + 1 {
    codes.push(f2[i].code)
  }
  assert_true(codes.contains("HISTOGRAM_MISSING_LE"))
  assert_true(codes.contains("SHORT_RATE_WINDOW"))

  let f3 = @moonpromql.lint_query("sum by (le) (rate(req_bucket[5m]))")
  assert_eq(f3.length(), 0)
}

///|
test "alerting rule engine pending-to-firing state machine" {
  let db = @moonpromql.Tsdb::new()
  // CPU spikes above 0.8 from t=1m through t=4m, drops at t=5m
  db.load_prom_series(
    60000L, "cpu_usage{host=\"node1\"} 0.3 0.9 0.92 0.95 0.91 0.4",
  )

  let rules : Array[@moonpromql.AlertRule] = [
    {
      name: "HighCpu",
      expr_str: "cpu_usage > 0.8",
      for_ms: 120000L, // 2 minutes
      labels: [("severity", "page")],
      annotations: [],
    },
  ]

  let snaps = @moonpromql.eval_alert_rules(db, rules, 0L, 300000L, 60000L)
  assert_eq(snaps.length(), 6)
  // t=0m: inactive
  assert_eq(snaps[0].pending.length(), 0)
  assert_eq(snaps[0].firing.length(), 0)
  // t=1m: pending (0m elapsed < 2m)
  assert_eq(snaps[1].pending.length(), 1)
  assert_eq(snaps[1].firing.length(), 0)
  // t=2m: pending (1m elapsed < 2m)
  assert_eq(snaps[2].pending.length(), 1)
  assert_eq(snaps[2].firing.length(), 0)
  // t=3m: FIRING! (2m elapsed >= 2m)
  assert_eq(snaps[3].pending.length(), 0)
  assert_eq(snaps[3].firing.length(), 1)
  assert_eq(snaps[3].firing[0].labels.get("alertname"), "HighCpu")
  assert_eq(snaps[3].firing[0].labels.get("severity"), "page")
  // t=4m: still firing
  assert_eq(snaps[4].firing.length(), 1)
  // t=5m: recovered -> inactive
  assert_eq(snaps[5].pending.length(), 0)
  assert_eq(snaps[5].firing.length(), 0)
}
