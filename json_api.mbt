///|
/// Prometheus HTTP API v1 JSON Serializer:
/// Formats PromQL query results (`scalar`, `string`, `vector`, `matrix`),
/// static linter findings, and alert snapshots into standard Prometheus JSON
/// envelopes suitable for Wasm/JS bindings and Grafana-compatible frontends.

///|
fn json_escape(s : String) -> String {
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
fn json_prom_float(v : Double) -> String {
  if v.is_nan() {
    "\"NaN\""
  } else if v.is_pos_inf() {
    "\"+Inf\""
  } else if v.is_neg_inf() {
    "\"-Inf\""
  } else {
    json_escape(v.to_string())
  }
}

///|
fn json_labels(labels : Labels) -> String {
  let buf = StringBuilder()
  buf.write_char('{')
  for i = 0; i < labels.pairs.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(json_escape(labels.pairs[i].name))
    buf.write_char(':')
    buf.write_string(json_escape(labels.pairs[i].value))
  }
  buf.write_char('}')
  buf.to_string()
}

///|
/// Serialize a PromQL Value into a Prometheus HTTP API v1 `/api/v1/query` JSON response.
pub fn value_to_prom_json(val : Value, ts_ms : Int64) -> String {
  let ts_sec = (ts_ms.to_double() / 1000.0).to_string()
  let buf = StringBuilder()
  buf.write_string("{\"status\":\"success\",\"data\":{")
  match val {
    Scalar(v) => {
      buf.write_string("\"resultType\":\"scalar\",\"result\":[")
      buf.write_string(ts_sec)
      buf.write_char(',')
      buf.write_string(json_prom_float(v))
      buf.write_char(']')
    }
    StrVal(s) => {
      buf.write_string("\"resultType\":\"string\",\"result\":[")
      buf.write_string(ts_sec)
      buf.write_char(',')
      buf.write_string(json_escape(s))
      buf.write_char(']')
    }
    Vector(vs) => {
      buf.write_string("\"resultType\":\"vector\",\"result\":[")
      for i = 0; i < vs.length(); i = i + 1 {
        if i > 0 {
          buf.write_char(',')
        }
        let s = vs[i]
        let s_ts = (s.ts_ms.to_double() / 1000.0).to_string()
        buf.write_string("{\"metric\":")
        buf.write_string(json_labels(s.labels))
        buf.write_string(",\"value\":[")
        buf.write_string(s_ts)
        buf.write_char(',')
        buf.write_string(json_prom_float(s.value))
        buf.write_string("]}")
      }
      buf.write_char(']')
    }
    Matrix(ms) => {
      buf.write_string("\"resultType\":\"matrix\",\"result\":[")
      for i = 0; i < ms.length(); i = i + 1 {
        if i > 0 {
          buf.write_char(',')
        }
        let m = ms[i]
        buf.write_string("{\"metric\":")
        buf.write_string(json_labels(m.labels))
        buf.write_string(",\"values\":[")
        for j = 0; j < m.samples.length(); j = j + 1 {
          if j > 0 {
            buf.write_char(',')
          }
          let pt = m.samples[j]
          let pt_ts = (pt.ts_ms.to_double() / 1000.0).to_string()
          buf.write_char('[')
          buf.write_string(pt_ts)
          buf.write_char(',')
          buf.write_string(json_prom_float(pt.value))
          buf.write_char(']')
        }
        buf.write_string("]}")
      }
      buf.write_char(']')
    }
  }
  buf.write_string("}}")
  buf.to_string()
}

///|
/// Serialize static linter findings into structured JSON for editor/CI integrations.
pub fn lint_findings_to_json(findings : Array[LintFinding]) -> String {
  let buf = StringBuilder()
  buf.write_char('[')
  for i = 0; i < findings.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let f = findings[i]
    let sev = match f.severity {
      Info => "info"
      Warning => "warning"
      Error => "error"
    }
    buf.write_string("{\"code\":")
    buf.write_string(json_escape(f.code))
    buf.write_string(",\"severity\":")
    buf.write_string(json_escape(sev))
    buf.write_string(",\"message\":")
    buf.write_string(json_escape(f.message))
    buf.write_string(",\"suggestion\":")
    buf.write_string(json_escape(f.suggestion))
    buf.write_char('}')
  }
  buf.write_char(']')
  buf.to_string()
}
