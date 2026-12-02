///|
/// Dedicated tests for extended PromQL static lint rules.

///|
test "extended static linter catches empty selectors, duplicates, wide subqueries, float equality" {
  let empty_f = @moonpromql.lint_query("{}")
  assert_true(empty_f.length() >= 1)
  assert_eq(empty_f[0].code, "EMPTY_SELECTOR")

  let dup_f = @moonpromql.lint_query("up{job=\"a\", job=\"b\"}")
  let dup_codes : Array[String] = []
  for i = 0; i < dup_f.length(); i = i + 1 {
    dup_codes.push(dup_f[i].code)
  }
  assert_true(dup_codes.contains("DUPLICATE_MATCHER"))

  let sub_f = @moonpromql.lint_query("max_over_time(up[7d:5m])")
  let sub_codes : Array[String] = []
  for i = 0; i < sub_f.length(); i = i + 1 {
    sub_codes.push(sub_f[i].code)
  }
  assert_true(sub_codes.contains("WIDE_SUBQUERY_RANGE"))

  let eq_f = @moonpromql.lint_query("cpu_usage == 0.333")
  let eq_codes : Array[String] = []
  for i = 0; i < eq_f.length(); i = i + 1 {
    eq_codes.push(eq_f[i].code)
  }
  assert_true(eq_codes.contains("FLOAT_EXACT_EQUALITY"))
}
