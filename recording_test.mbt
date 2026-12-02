///|
/// Tests for chained Prometheus Recording Rules feeding downstream alerts.

///|
test "chained recording rules materialize derived metrics into TSDB" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(
    60000L, "http_requests_total{job=\"api\",code=\"200\"} 0+90x10",
  )
  db.load_prom_series(
    60000L, "http_requests_total{job=\"api\",code=\"500\"} 0+10x10",
  )

  let rules : Array[@moonpromql.RecordingRule] = [
    {
      record: "job:http_requests:rate5m",
      expr_str: "sum by (job) (rate(http_requests_total[5m]))",
      labels: [("tier", "edge")],
    },
    {
      record: "job:http_errors:ratio5m",
      expr_str: "sum by (job) (rate(http_requests_total{code=\"500\"}[5m])) / on(job) job:http_requests:rate5m",
      labels: [("tier", "edge")],
    },
  ]

  let stats = @moonpromql.eval_recording_rules(
    db, "slo_rules", rules, 300000L, 600000L, 60000L,
  )
  assert_eq(stats.rules_evaluated, 2)
  assert_eq(stats.samples_written, 12)

  // Query the chained derived recording rule directly
  match
    @moonpromql.query_instant(
      db, "job:http_errors:ratio5m{job=\"api\"}", 600000L,
    ) {
    @moonpromql.Vector(vs) => {
      assert_eq(vs.length(), 1)
      assert_eq(vs[0].labels.get("tier"), "edge")
      let diff = (vs[0].value - 0.1).abs()
      assert_true(diff < 1.0e-6)
    }
    _ => fail("expected materialized vector")
  }
}
