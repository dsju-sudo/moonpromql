///|
/// JS/Wasm Browser Playground Bridge for `moonpromql`.
/// Compiled directly via `moon build --target js` into an ES Module consumed
/// by `docs/index.html` (zero hand-written JS reimplementation!).

///|
fn esc(s : String) -> String {
  let buf = StringBuilder()
  buf.write_char('"')
  for ch in s {
    match ch {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\r' => buf.write_string("\\r")
      '\t' => buf.write_string("\\t")
      _ => buf.write_char(ch)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
fn split_input_lines(text : String) -> Array[String] {
  let out : Array[String] = []
  let chars = text.to_array()
  let mut start = 0
  for i = 0; i < chars.length(); i = i + 1 {
    if chars[i] == '\n' {
      let end = if i > start && chars[i - 1] == '\r' { i - 1 } else { i }
      out.push(String::from_array(chars[start:end]))
      start = i + 1
    }
  }
  if start < chars.length() {
    let end = if chars[chars.length() - 1] == '\r' {
      chars.length() - 1
    } else {
      chars.length()
    }
    out.push(String::from_array(chars[start:end]))
  }
  out
}

///|
/// Parse, format, optimize, score complexity, and lint a PromQL query.
/// Returns a structured JSON string.
pub fn inspect_promql(query : String) -> String {
  try {
    let ast = @promql.parse(query)
    let formatted = @promql.format_expr(ast)
    let optimized = @promql.format_expr(@promql.optimize_expr(ast))
    let c = @promql.analyze_complexity(ast)
    let findings = @promql.lint_expr(ast)
    let lint_json = @promql.lint_findings_to_json(findings)
    "{\"ok\":true,\"formatted\":" +
    esc(formatted) +
    ",\"optimized\":" +
    esc(optimized) +
    ",\"complexity\":{\"nodes\":" +
    c.node_count.to_string() +
    ",\"depth\":" +
    c.max_depth.to_string() +
    ",\"selectors\":" +
    c.selector_count.to_string() +
    ",\"regexMatchers\":" +
    c.regex_matcher_count.to_string() +
    ",\"subqueries\":" +
    c.subquery_count.to_string() +
    "},\"lint\":" +
    lint_json +
    "}"
  } catch {
    err => "{\"ok\":false,\"error\":" + esc(Show::to_string(err)) + "}"
  }
}

///|
/// Load multi-line Prometheus `promqltest` series into TSDB and evaluate instant query.
pub fn eval_promql_series(
  series_text : String,
  interval_ms : Int32,
  query : String,
  eval_ts_ms : Int32,
) -> String {
  try {
    let db = @promql.Tsdb::new()
    let lines = split_input_lines(series_text)
    for i = 0; i < lines.length(); i = i + 1 {
      db.load_prom_series(interval_ms.to_int64(), lines[i])
    }
    let val = @promql.query_instant(db, query, eval_ts_ms.to_int64())
    @promql.value_to_prom_json(val, eval_ts_ms.to_int64())
  } catch {
    err => "{\"status\":\"error\",\"error\":" + esc(Show::to_string(err)) + "}"
  }
}

///|
/// Evaluate a range query over [start_ms, end_ms] at step_ms and return Prometheus Matrix JSON.
pub fn eval_promql_range_series(
  series_text : String,
  interval_ms : Int32,
  query : String,
  start_ms : Int32,
  end_ms : Int32,
  step_ms : Int32,
) -> String {
  try {
    let db = @promql.Tsdb::new()
    let lines = split_input_lines(series_text)
    for i = 0; i < lines.length(); i = i + 1 {
      db.load_prom_series(interval_ms.to_int64(), lines[i])
    }
    let ast = @promql.parse(query)
    let matrix = @promql.eval_range(
      db,
      ast,
      start_ms.to_int64(),
      end_ms.to_int64(),
      step_ms.to_int64(),
    )
    @promql.value_to_prom_json(@promql.Matrix(matrix), end_ms.to_int64())
  } catch {
    err => "{\"status\":\"error\",\"error\":" + esc(Show::to_string(err)) + "}"
  }
}

///|
/// Parse and run a complete `promtool test rules` YAML specification and return JSON report.
pub fn run_yaml_suite(yaml_text : String) -> String {
  try {
    let rep = @promql.run_promtool_yaml("playground_suite", yaml_text)
    let buf = StringBuilder()
    buf.write_string("{\"ok\":true,\"passed\":")
    buf.write_string(rep.passed.to_string())
    buf.write_string(",\"failed\":")
    buf.write_string(rep.failed.to_string())
    buf.write_string(",\"failures\":[")
    for i = 0; i < rep.failures.length(); i = i + 1 {
      if i > 0 {
        buf.write_char(',')
      }
      buf.write_string(esc(rep.failures[i]))
    }
    buf.write_string("]}")
    buf.to_string()
  } catch {
    err => "{\"ok\":false,\"error\":" + esc(Show::to_string(err)) + "}"
  }
}
