///|
/// Tests for forecasting (predict_linear), statistical over_time, and math functions.

///|
test "predict_linear forecasts disk usage accurately" {
  let db = @moonpromql.Tsdb::new()
  // Free disk bytes drop by 100 every 60s: 1000, 900, 800, 700, 600 at t=0..4m
  db.load_prom_series(60000L, "disk_free_bytes{dev=\"sda1\"} 1000-100x4")

  // Predict 180s (3m) ahead from t=4m => 600 - 300 = 300
  match
    @moonpromql.query_instant(
      db, "predict_linear(disk_free_bytes[4m], 180)", 240000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 300.0).abs() < 1.0e-5)
    }
    _ => fail("expected vector")
  }
}

///|
test "quantile_over_time, stddev_over_time, sgn, deg, rad, pi" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(60000L, "vals{k=\"a\"} 2 4 4 4 5 5 7 9")
  // Population variance of [2,4,4,4,5,5,7,9] is 4.0, stddev is 2.0
  match @moonpromql.query_instant(db, "stddev_over_time(vals[10m])", 420000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 2.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
  match
    @moonpromql.query_instant(db, "quantile_over_time(0.5, vals[10m])", 420000L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 4.5).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "deg(vector(pi()))", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value - 180.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
  match @moonpromql.query_instant(db, "sgn(vector(-7))", 0L) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_true((vs[0].value + 1.0).abs() < 1.0e-6)
    }
    _ => fail("expected vector")
  }
}
