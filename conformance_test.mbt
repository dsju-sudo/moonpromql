///|
/// Prometheus PromQL Edge-Case Conformance Test Suite:
/// Verifies staleness/lookback delta, group_right, count_values, deriv,
/// changes, idelta, label_join, clamp_min/clamp_max, sort/sort_desc,
/// and multi-step range query evaluation.

///|
test "lookback delta and missing samples" {
  let db = @moonpromql.Tsdb::new()
  // Sample at t=0m, missing at t=1m..6m (beyond default 5m lookback)
  db.load_prom_series(60000L, "heartbeat{node=\"a\"} 1")
  // At t=4m (240s <= 300s lookback): present
  match @moonpromql.query_instant(db, "heartbeat", 240000L) {
    @moonpromql.Vector(vs) => assert_eq(vs.length(), 1)
    _ => fail("expected vector")
  }
  // At t=6m (360s > 300s lookback): stale/absent
  match @moonpromql.query_instant(db, "heartbeat", 360000L) {
    @moonpromql.Vector(vs) => assert_eq(vs.length(), 0)
    _ => fail("expected empty vector")
  }
}

///|
test "group_right, count_values, label_join, clamp, and sort" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(60000L, "node_cap{node=\"n1\",zone=\"z1\"} 100")
  db.load_prom_series(60000L, "pod_req{pod=\"p1\",node=\"n1\"} 20")
  db.load_prom_series(60000L, "pod_req{pod=\"p2\",node=\"n1\"} 50")
  db.load_prom_series(60000L, "pod_req{pod=\"p3\",node=\"n1\"} 20")

  // group_right copies zone label from LHS onto RHS pods
  match
    @moonpromql.query_instant(
      db, "node_cap / on(node) group_right(zone) pod_req", 0L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 3)
      assert_eq(vs[0].labels.get("zone"), "z1")
    }
    _ => fail("expected vector")
  }

  // count_values("req_val", pod_req) => 20: 2, 50: 1
  match
    @moonpromql.query_instant(db, "count_values(\"req_val\", pod_req)", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 2)
      let mut cnt20 = 0.0
      for i = 0; i < vs.length(); i = i + 1 {
        if vs[i].labels.get("req_val") == "20" {
          cnt20 = vs[i].value
        }
      }
      assert_true((cnt20 - 2.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }

  // label_join combines pod and node with "/"
  match
    @moonpromql.query_instant(
      db, "label_join(pod_req{pod=\"p1\"}, \"full\", \"/\", \"node\", \"pod\")",
      0L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_eq(vs[0].labels.get("full"), "n1/p1")
    }
    _ => fail("expected vector")
  }

  // clamp_min & sort_desc
  match @moonpromql.query_instant(db, "sort_desc(clamp_min(pod_req, 30))", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 3)
      assert_true((vs[0].value - 50.0).abs() < 1.0e-6)
      assert_true((vs[1].value - 30.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
}

///|
test "deriv, changes, idelta, and multi-step eval_range" {
  let db = @moonpromql.Tsdb::new()
  // Drops 120 every 60s => deriv = -2.0/sec, idelta = -120, changes = 4
  db.load_prom_series(60000L, "queue_depth{q=\"main\"} 500 380 260 140 20")

  match @moonpromql.query_instant(db, "deriv(queue_depth[4m])", 240000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value + 2.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
  // Under Prometheus v3.0 left-open `(0m, 4m]`, 4 samples {380, 260, 140, 20} => 3 value changes
  match @moonpromql.query_instant(db, "changes(queue_depth[4m])", 240000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 3.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
  // Under Prometheus v2 closed `[0m, 4m]`, 5 samples {500, 380, 260, 140, 20} => 4 value changes
  match
    @moonpromql.query_instant(
      db,
      "changes(queue_depth[4m])",
      240000L,
      range_mode=@moonpromql.PromV2Closed,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 4.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "idelta(queue_depth[4m])", 240000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value + 120.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }

  // Multi-step range query across 0..4m at 1m step => 5 points
  let ast = @moonpromql.parse("queue_depth * 2")
  let matrix = @moonpromql.eval_range(db, ast, 0L, 240000L, 60000L)
  assert_eq(matrix.length(), 1)
  assert_eq(matrix[0].samples.length(), 5)
  assert_true((matrix[0].samples[0].value - 1000.0).abs() < 1.0e-6)
  assert_true((matrix[0].samples[4].value - 40.0).abs() < 1.0e-6)
}
