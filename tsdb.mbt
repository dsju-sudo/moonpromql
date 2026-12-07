///|
/// In-memory TSDB, canonical sorted Labels, and Prometheus promqltest-style
/// series loader (e.g., `http_requests_total{job="api"} 0+10x5`).

///|
#derive(Eq, Debug)
pub(all) struct LabelPair {
  name : String
  value : String
}

///|
#derive(Eq, Debug)
pub(all) struct Labels {
  pairs : Array[LabelPair]
}

///|
pub fn Labels::empty() -> Labels {
  { pairs: [], }
}

///|
pub fn Labels::from_pairs(raw : Array[(String, String)]) -> Labels {
  let pairs : Array[LabelPair] = []
  for i = 0; i < raw.length(); i = i + 1 {
    let (k, v) = raw[i]
    if v != "" {
      // Replace if duplicate key
      let mut found = false
      for j = 0; j < pairs.length(); j = j + 1 {
        if pairs[j].name == k {
          pairs[j] = { name: k, value: v, }
          found = true
          break
        }
      }
      if !found {
        pairs.push({ name: k, value: v, })
      }
    }
  }
  pairs.sort_by(fn(a, b) { a.name.compare(b.name) })
  { pairs, }
}

///|
pub fn Labels::get(self : Labels, name : String) -> String {
  for i = 0; i < self.pairs.length(); i = i + 1 {
    if self.pairs[i].name == name {
      return self.pairs[i].value
    }
  }
  ""
}

///|
pub fn Labels::set(self : Labels, name : String, value : String) -> Labels {
  let raw : Array[(String, String)] = []
  let mut replaced = false
  for i = 0; i < self.pairs.length(); i = i + 1 {
    let p = self.pairs[i]
    if p.name == name {
      if value != "" {
        raw.push((name, value))
      }
      replaced = true
    } else {
      raw.push((p.name, p.value))
    }
  }
  if !replaced && value != "" {
    raw.push((name, value))
  }
  Labels::from_pairs(raw)
}

///|
pub fn Labels::drop(self : Labels, name : String) -> Labels {
  self.set(name, "")
}

///|
pub fn Labels::keep_only(self : Labels, names : Array[String]) -> Labels {
  let raw : Array[(String, String)] = []
  for i = 0; i < self.pairs.length(); i = i + 1 {
    let p = self.pairs[i]
    if names.contains(p.name) {
      raw.push((p.name, p.value))
    }
  }
  Labels::from_pairs(raw)
}

///|
pub fn Labels::without_names(self : Labels, names : Array[String]) -> Labels {
  let raw : Array[(String, String)] = []
  for i = 0; i < self.pairs.length(); i = i + 1 {
    let p = self.pairs[i]
    if !names.contains(p.name) {
      raw.push((p.name, p.value))
    }
  }
  Labels::from_pairs(raw)
}

///|
pub fn Labels::signature(self : Labels) -> String {
  let buf = StringBuilder()
  for i = 0; i < self.pairs.length(); i = i + 1 {
    if i > 0 {
      buf.write_char('\u{1f}')
    }
    buf.write_string(self.pairs[i].name)
    buf.write_char('=')
    buf.write_string(self.pairs[i].value)
  }
  buf.to_string()
}

///|
pub fn Labels::to_prom_string(self : Labels) -> String {
  let metric = self.get("__name__")
  let buf = StringBuilder()
  buf.write_string(metric)
  let non_name : Array[LabelPair] = []
  for i = 0; i < self.pairs.length(); i = i + 1 {
    if self.pairs[i].name != "__name__" {
      non_name.push(self.pairs[i])
    }
  }
  if non_name.length() > 0 || metric == "" {
    buf.write_char('{')
    for i = 0; i < non_name.length(); i = i + 1 {
      if i > 0 {
        buf.write_string(", ")
      }
      buf.write_string(non_name[i].name)
      buf.write_string("=\"")
      buf.write_string(non_name[i].value)
      buf.write_char('"')
    }
    buf.write_char('}')
  }
  buf.to_string()
}

///|
pub fn Labels::matches(
  self : Labels,
  metric : String,
  matchers : Array[LabelMatcher],
) -> Bool {
  if metric != "" && self.get("__name__") != metric {
    return false
  }
  for i = 0; i < matchers.length(); i = i + 1 {
    let m = matchers[i]
    let actual = self.get(m.name)
    let ok = match m.op {
      Eq => actual == m.value
      Neq => actual != m.value
      Re => regex_full_match(m.value, actual)
      Nre => !regex_full_match(m.value, actual)
    }
    if !ok {
      return false
    }
  }
  true
}

///|
/// Parse a Prometheus metric/label selector string like `up{job="api",code="200"}`,
/// `{job="api"}`, or `{}` into canonical sorted `Labels`.
pub fn Labels::from_prom_selector(raw : String) -> Labels raise ParseError {
  let s = raw.trim().to_owned()
  if s == "" || s == "{}" {
    return Labels::empty()
  }
  let expr = parse(s)
  match expr {
    VectorSelector(metric, matchers, _, _) => {
      let pairs : Array[(String, String)] = []
      if metric != "" {
        pairs.push(("__name__", metric))
      }
      for i = 0; i < matchers.length(); i = i + 1 {
        pairs.push((matchers[i].name, matchers[i].value))
      }
      Labels::from_pairs(pairs)
    }
    _ => raise ParseError(0, "invalid label selector: " + raw)
  }
}

///|
#derive(Eq, Debug)
pub(all) struct Sample {
  ts_ms : Int64
  value : Double
}

///|
#derive(Eq, Debug)
pub(all) struct Series {
  labels : Labels
  samples : Array[Sample]
  stale_ts : Array[Int64]
}

///|
pub struct Tsdb {
  series : Array[Series]
}

///|
pub fn Tsdb::new() -> Tsdb {
  { series: [], }
}

///|
fn upsert_samples(target : Array[Sample], incoming : Array[Sample]) -> Unit {
  for j = 0; j < incoming.length(); j = j + 1 {
    let pt = incoming[j]
    let mut replaced = false
    for k = 0; k < target.length(); k = k + 1 {
      if target[k].ts_ms == pt.ts_ms {
        target[k] = pt
        replaced = true
        break
      }
    }
    if !replaced {
      target.push(pt)
    }
  }
  target.sort_by(fn(a, b) { a.ts_ms.compare(b.ts_ms) })
}

///|
fn upsert_stale_ts(target : Array[Int64], incoming : Array[Int64]) -> Unit {
  for j = 0; j < incoming.length(); j = j + 1 {
    let ts = incoming[j]
    if !target.contains(ts) {
      target.push(ts)
    }
  }
  target.sort_by(fn(a, b) { a.compare(b) })
}

///|
pub fn Tsdb::add_series(
  self : Tsdb,
  labels : Labels,
  samples : Array[Sample],
) -> Unit {
  let dedup : Array[Sample] = []
  upsert_samples(dedup, samples)
  let sig = labels.signature()
  for i = 0; i < self.series.length(); i = i + 1 {
    if self.series[i].labels.signature() == sig {
      upsert_samples(self.series[i].samples, dedup)
      return
    }
  }
  self.series.push({ labels, samples: dedup, stale_ts: [], })
}

///|
pub fn Tsdb::add_stale_markers(
  self : Tsdb,
  labels : Labels,
  markers : Array[Int64],
) -> Unit {
  if markers.length() == 0 {
    return
  }
  let dedup : Array[Int64] = []
  upsert_stale_ts(dedup, markers)
  let sig = labels.signature()
  for i = 0; i < self.series.length(); i = i + 1 {
    if self.series[i].labels.signature() == sig {
      upsert_stale_ts(self.series[i].stale_ts, dedup)
      return
    }
  }
  self.series.push({ labels, samples: [], stale_ts: dedup, })
}

///|
pub fn Tsdb::add_sample(
  self : Tsdb,
  labels : Labels,
  ts_ms : Int64,
  value : Double,
) -> Unit {
  self.add_series(labels, [{ ts_ms, value, }])
}

///|
/// Select all series matching metric & label matchers.
pub fn Tsdb::select(
  self : Tsdb,
  metric : String,
  matchers : Array[LabelMatcher],
) -> Array[Series] {
  let out : Array[Series] = []
  for i = 0; i < self.series.length(); i = i + 1 {
    if self.series[i].labels.matches(metric, matchers) {
      out.push(self.series[i])
    }
  }
  out
}

///|
fn split_ws(s : String) -> Array[String] {
  let out : Array[String] = []
  let chars = s.to_array()
  let mut i = 0
  while i < chars.length() {
    while i < chars.length() &&
          (chars[i] == ' ' || chars[i] == '\t' || chars[i] == '\r') {
      i = i + 1
    }
    let start = i
    while i < chars.length() &&
          chars[i] != ' ' &&
          chars[i] != '\t' &&
          chars[i] != '\r' {
      i = i + 1
    }
    if i > start {
      out.push(String::from_array(chars[start:i]))
    }
  }
  out
}

///|
fn parse_uint_str(s : String) -> Int32 raise ParseError {
  let chars = s.to_array()
  if chars.length() == 0 {
    raise ParseError(0, "empty integer")
  }
  let mut v = 0
  for i = 0; i < chars.length(); i = i + 1 {
    if !is_digit(chars[i]) {
      raise ParseError(i, "expected integer: " + s)
    }
    v = v * 10 + (chars[i].to_int() - '0'.to_int())
  }
  v
}

///|
/// Load Prometheus `promqltest`-style compact series notation into Tsdb!
/// Examples:
///   `http_requests_total{job="api",code="200"} 0+10x10`
///   `cpu_usage{host="a"} 0.2 0.4 _ 0.8`
///   `mem_bytes{host="b"} 100-5x4`
pub fn Tsdb::load_prom_series(
  self : Tsdb,
  interval_ms : Int64,
  line : String,
) -> Unit raise ParseError {
  let trimmed = line.trim().to_owned()
  if trimmed == "" || trimmed.has_prefix("#") {
    return
  }
  let chars = trimmed.to_array()
  let len = chars.length()
  // Find end of metric{...} selector
  let mut split_at = 0
  let mut in_brace = false
  let mut in_quote = false
  while split_at < len {
    let c = chars[split_at]
    if c == '"' {
      in_quote = !in_quote
    } else if !in_quote {
      if c == '{' {
        in_brace = true
      } else if c == '}' {
        in_brace = false
        split_at = split_at + 1
        break
      } else if !in_brace && (c == ' ' || c == '\t') {
        break
      }
    }
    split_at = split_at + 1
  }
  let selector_str = String::from_array(chars[0:split_at])
  let values_str = String::from_array(chars[split_at:len])

  let expr = parse(selector_str)
  let labels = match expr {
    VectorSelector(metric, matchers, _, _) => {
      let pairs : Array[(String, String)] = []
      if metric != "" {
        pairs.push(("__name__", metric))
      }
      for i = 0; i < matchers.length(); i = i + 1 {
        pairs.push((matchers[i].name, matchers[i].value))
      }
      Labels::from_pairs(pairs)
    }
    _ => raise ParseError(0, "invalid series selector in load_prom_series")
  }

  let tokens = split_ws(values_str)
  let samples : Array[Sample] = []
  let stale_markers : Array[Int64] = []
  let mut step_idx = 0L
  for i = 0; i < tokens.length(); i = i + 1 {
    let tok = tokens[i]
    if tok == "_" {
      step_idx = step_idx + 1L
      continue
    }
    if tok.has_prefix("_x") {
      let count = parse_uint_str(String::from_array(tok.to_array()[2:]))
      step_idx = step_idx + count.to_int64()
      continue
    }
    if tok == "stale" {
      stale_markers.push(step_idx * interval_ms)
      step_idx = step_idx + 1L
      continue
    }
    if tok.has_prefix("stalex") {
      let count = parse_uint_str(String::from_array(tok.to_array()[6:]))
      for k = 0; k < count; k = k + 1 {
        stale_markers.push(step_idx * interval_ms)
        step_idx = step_idx + 1L
      }
      continue
    }
    // Check shorthand: base+delta x count or base-delta x count or base x count
    // Note: in promtool series notation, `0x5` is `0+0x5` (zero repeated 5+1 times).
    let tc = tok.to_array()
    let mut x_pos = -1
    for j = 0; j < tc.length(); j = j + 1 {
      if tc[j] == 'x' {
        x_pos = j
        break
      }
    }
    if x_pos > 0 {
      let left = String::from_array(tc[0:x_pos])
      let count = parse_uint_str(String::from_array(tc[x_pos + 1:]))
      // Look for + or - (skipping leading sign at index 0)
      let lc = left.to_array()
      let mut op_pos = -1
      let mut is_sub = false
      for j = 1; j < lc.length(); j = j + 1 {
        if (lc[j] == '+' || lc[j] == '-') &&
          lc[j - 1] != 'e' &&
          lc[j - 1] != 'E' {
          op_pos = j
          is_sub = lc[j] == '-'
          break
        }
      }
      if op_pos > 0 {
        let base = parse_float_str(String::from_array(lc[0:op_pos]), 0)
        let delta = parse_float_str(String::from_array(lc[op_pos + 1:]), 0)
        let signed_delta = if is_sub { -delta } else { delta }
        for k = 0; k <= count; k = k + 1 {
          samples.push({
            ts_ms: step_idx * interval_ms,
            value: base + signed_delta * k.to_double(),
          })
          step_idx = step_idx + 1L
        }
      } else {
        let base = parse_float_str(left, 0)
        for k = 0; k <= count; k = k + 1 {
          samples.push({ ts_ms: step_idx * interval_ms, value: base, })
          step_idx = step_idx + 1L
        }
      }
    } else {
      let val = parse_float_str(tok, 0)
      samples.push({ ts_ms: step_idx * interval_ms, value: val, })
      step_idx = step_idx + 1L
    }
  }
  if samples.length() > 0 || stale_markers.length() == 0 {
    self.add_series(labels, samples)
  }
  if stale_markers.length() > 0 {
    self.add_stale_markers(labels, stale_markers)
  }
}
