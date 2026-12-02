///|
/// Unit tests for PromQL AST Optimizer & Complexity Analyzer.

///|
test "constant folding and algebraic identity elimination" {
  let e1 = @moonpromql.optimize_expr(@moonpromql.parse("(2 + 3) * (10 - 4)"))
  assert_eq(e1, @moonpromql.NumberLiteral(30.0))

  let e2 = @moonpromql.optimize_expr(@moonpromql.parse("--42"))
  assert_eq(e2, @moonpromql.NumberLiteral(42.0))

  let e3 = @moonpromql.optimize_expr(
    @moonpromql.parse("http_requests_total * 1 + 0"),
  )
  assert_eq(@moonpromql.format_expr(e3), "http_requests_total")
}

///|
test "matcher deduplication and query complexity analysis" {
  let ast = @moonpromql.parse(
    "sum by (job) (rate(http_requests_total{job=\"api\", code=~\"5..\", job=\"api\"}[5m]))",
  )
  let opt = @moonpromql.optimize_expr(ast)
  assert_eq(
    @moonpromql.format_expr(opt),
    "sum by (job)(rate(http_requests_total{code=~\"5..\", job=\"api\"}[5m]))",
  )

  let c = @moonpromql.analyze_complexity(opt)
  assert_eq(c.selector_count, 1)
  assert_eq(c.regex_matcher_count, 1)
  assert_eq(c.subquery_count, 0)
  assert_true(c.node_count >= 3)
}
