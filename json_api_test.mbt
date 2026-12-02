///|
/// Tests for Prometheus HTTP API v1 JSON serialization.

///|
test "value_to_prom_json formats vector, scalar, and special floats" {
  let db = @moonpromql.Tsdb::new()
  db.load_prom_series(60000L, "up{job=\"api\"} 1")
  let val = @moonpromql.query_instant(db, "up", 0L)
  let json = @moonpromql.value_to_prom_json(val, 0L)
  assert_true(json.contains("\"status\":\"success\""))
  assert_true(json.contains("\"resultType\":\"vector\""))
  assert_true(json.contains("\"job\":\"api\""))

  let nan_json = @moonpromql.value_to_prom_json(
    @moonpromql.Scalar(0.0 / 0.0),
    1000L,
  )
  assert_true(nan_json.contains("\"NaN\""))

  let findings = @moonpromql.lint_query("http_requests_total")
  let lint_json = @moonpromql.lint_findings_to_json(findings)
  assert_true(lint_json.contains("\"COUNTER_WITHOUT_RATE\""))
}
