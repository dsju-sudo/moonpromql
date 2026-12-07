///|
/// Full PromQL Instant & Range Query Evaluator (Targeting Prometheus v3.0 PromQL Specification).
/// Implements Prometheus v3.0 left-open, right-closed `(start, end]` range/lookback/subquery
/// boundary semantics by default (with explicit `RangeMode::PromV2Closed` opt-in for v2.53 LTS),
/// epoch-aligned subquery stepping, offset/@ modifiers, vector matching, 12 aggregations,
/// and 45+ core PromQL functions.

///|
/// Controls range-vector, lookback-delta, and subquery boundary inclusion:
/// - `PromV3LeftOpen` (default): Prometheus v3.0+ left-open, right-closed `(start, end]`
/// - `PromV2Closed`: Legacy Prometheus v2.x (`<= v2.55`) closed `[start, end]`
#derive(Eq, Debug)
pub(all) enum RangeMode {
  PromV3LeftOpen
  PromV2Closed
}

///|
///Smallest integer multiple of `step` that is `>= ts` (handles negative timestamps).
fn ceil_to_step(ts : Int64, step : Int64) -> Int64 {
  let rem = ts % step
  if rem == 0L {
    ts
  } else if rem > 0L {
    ts + (step - rem)
  } else {
    ts - rem
  }
}

///|
let unset_bound_sentinel : Int64 = -9223372036854775808L

///|
fn resolve_at_ts(
  at_ms : Int64?,
  eval_ts_ms : Int64,
  query_start_ms : Int64,
  query_end_ms : Int64,
) -> Int64 {
  let eff_start = if query_start_ms == unset_bound_sentinel {
    eval_ts_ms
  } else {
    query_start_ms
  }
  let eff_end = if query_end_ms == unset_bound_sentinel {
    eval_ts_ms
  } else {
    query_end_ms
  }
  match at_ms {
    Some(t) =>
      if t == at_start_sentinel {
        eff_start
      } else if t == at_end_sentinel {
        eff_end
      } else {
        t
      }
    None => eval_ts_ms
  }
}

///|
fn range_bounds_for_expr(
  arg : Expr,
  eval_ts_ms : Int64,
  query_start_ms : Int64,
  query_end_ms : Int64,
) -> (Int64, Int64) {
  match arg {
    MatrixSelector(_, _, range_ms, offset_ms, at_ms) => {
      let base_ts = resolve_at_ts(
        at_ms, eval_ts_ms, query_start_ms, query_end_ms,
      )
      let end_ts = base_ts - offset_ms
      (end_ts - range_ms, end_ts)
    }
    SubqueryExpr(_, range_ms, _, offset_ms, at_ms) => {
      let base_ts = resolve_at_ts(
        at_ms, eval_ts_ms, query_start_ms, query_end_ms,
      )
      let end_ts = base_ts - offset_ms
      (end_ts - range_ms, end_ts)
    }
    ParenExpr(inner) =>
      range_bounds_for_expr(inner, eval_ts_ms, query_start_ms, query_end_ms)
    _ => (eval_ts_ms, eval_ts_ms)
  }
}

///|
/// Extract exact equality matchers (`=`, excluding `__name__`) for `absent()` and `absent_over_time()`,
/// matching Prometheus `createLabelsForAbsentFunction`.
fn absent_labels_from_arg(arg : Expr) -> Labels {
  match arg {
    VectorSelector(_, matchers, _, _) | MatrixSelector(_, matchers, _, _, _) => {
      let pairs : Array[(String, String)] = []
      for i = 0; i < matchers.length(); i = i + 1 {
        if matchers[i].op == Eq && matchers[i].name != "__name__" {
          pairs.push((matchers[i].name, matchers[i].value))
        }
      }
      Labels::from_pairs(pairs)
    }
    SubqueryExpr(inner, _, _, _, _) | ParenExpr(inner) =>
      absent_labels_from_arg(inner)
    _ => Labels::empty()
  }
}

///|
#derive(Eq, Debug)
pub(all) suberror EvalError {
  EvalError(String)
}

///|
pub impl Show for EvalError with fn output(self, logger) {
  match self {
    EvalError(msg) => logger.write_string("EvalError: " + msg)
  }
}

///|
#derive(Eq, Debug)
pub(all) struct VectorSample {
  labels : Labels
  ts_ms : Int64
  value : Double
}

///|
#derive(Eq, Debug)
pub(all) struct MatrixSeries {
  labels : Labels
  samples : Array[Sample]
}

///|
#derive(Eq, Debug)
pub(all) enum Value {
  Scalar(Double)
  StrVal(String)
  Vector(Array[VectorSample])
  Matrix(Array[MatrixSeries])
}

///|
fn eval_scalar_binop(op : BinOp, a : Double, b : Double) -> Double {
  match op {
    Add => a + b
    Sub => a - b
    Mul => a * b
    Div => a / b
    Mod => if b == 0.0 { 0.0 / 0.0 } else { a - (a / b).trunc() * b }
    Pow => @math.pow(a, b)
    Eq => if a == b { 1.0 } else { 0.0 }
    Neq => if a != b { 1.0 } else { 0.0 }
    Lt => if a < b { 1.0 } else { 0.0 }
    Lte => if a <= b { 1.0 } else { 0.0 }
    Gt => if a > b { 1.0 } else { 0.0 }
    Gte => if a >= b { 1.0 } else { 0.0 }
    _ => 0.0 / 0.0
  }
}

///|
fn cmp_passes(op : BinOp, a : Double, b : Double) -> Bool {
  match op {
    Eq => a == b
    Neq => a != b
    Lt => a < b
    Lte => a <= b
    Gt => a > b
    Gte => a >= b
    _ => true
  }
}

///|
fn match_signature(labels : Labels, m : VectorMatching) -> String {
  if m.on {
    labels.keep_only(m.matching_labels).signature()
  } else {
    let dropped = m.matching_labels.copy()
    dropped.push("__name__")
    labels.without_names(dropped).signature()
  }
}

///|
fn result_labels_for_binop(
  op : BinOp,
  lhs : Labels,
  rhs : Labels,
  m : VectorMatching,
) -> Labels {
  let mut base = match m.card {
    OneToMany => rhs
    _ => lhs
  }
  if !op.is_comparison() || m.return_bool {
    base = base.drop("__name__")
  }
  if m.card == ManyToOne {
    for i = 0; i < m.include_labels.length(); i = i + 1 {
      let lbl = m.include_labels[i]
      let v = rhs.get(lbl)
      if v != "" {
        base = base.set(lbl, v)
      }
    }
  } else if m.card == OneToMany {
    for i = 0; i < m.include_labels.length(); i = i + 1 {
      let lbl = m.include_labels[i]
      let v = lhs.get(lbl)
      if v != "" {
        base = base.set(lbl, v)
      }
    }
  }
  base
}

///|
fn eval_vector_binop(
  op : BinOp,
  lhs : Array[VectorSample],
  rhs : Array[VectorSample],
  m : VectorMatching,
  ts_ms : Int64,
) -> Array[VectorSample] raise EvalError {
  // Set operations: and, or, unless
  if op == And {
    let rhs_sigs : Array[String] = []
    for i = 0; i < rhs.length(); i = i + 1 {
      rhs_sigs.push(match_signature(rhs[i].labels, m))
    }
    let out : Array[VectorSample] = []
    for i = 0; i < lhs.length(); i = i + 1 {
      if rhs_sigs.contains(match_signature(lhs[i].labels, m)) {
        out.push(lhs[i])
      }
    }
    return out
  }
  if op == Unless {
    let rhs_sigs : Array[String] = []
    for i = 0; i < rhs.length(); i = i + 1 {
      rhs_sigs.push(match_signature(rhs[i].labels, m))
    }
    let out : Array[VectorSample] = []
    for i = 0; i < lhs.length(); i = i + 1 {
      if !rhs_sigs.contains(match_signature(lhs[i].labels, m)) {
        out.push(lhs[i])
      }
    }
    return out
  }
  if op == Or {
    let lhs_sigs : Array[String] = []
    let out : Array[VectorSample] = []
    for i = 0; i < lhs.length(); i = i + 1 {
      lhs_sigs.push(match_signature(lhs[i].labels, m))
      out.push(lhs[i])
    }
    for i = 0; i < rhs.length(); i = i + 1 {
      if !lhs_sigs.contains(match_signature(rhs[i].labels, m)) {
        out.push(rhs[i])
      }
    }
    return out
  }

  // Build map from signature -> list of rhs samples
  let out : Array[VectorSample] = []
  for i = 0; i < lhs.length(); i = i + 1 {
    let l = lhs[i]
    let lsig = match_signature(l.labels, m)
    let matches : Array[VectorSample] = []
    for j = 0; j < rhs.length(); j = j + 1 {
      if match_signature(rhs[j].labels, m) == lsig {
        matches.push(rhs[j])
      }
    }
    if matches.length() == 0 {
      continue
    }
    if m.card == OneToOne && matches.length() > 1 {
      raise EvalError(
        "found duplicate series for the match group on the right-hand-side",
      )
    }
    for k = 0; k < matches.length(); k = k + 1 {
      let r = matches[k]
      if op.is_comparison() {
        let passed = cmp_passes(op, l.value, r.value)
        if m.return_bool {
          out.push({
            labels: result_labels_for_binop(op, l.labels, r.labels, m),
            ts_ms,
            value: if passed {
              1.0
            } else {
              0.0
            },
          })
        } else if passed {
          out.push({
            labels: result_labels_for_binop(op, l.labels, r.labels, m),
            ts_ms,
            value: l.value,
          })
        }
      } else {
        let val = eval_scalar_binop(op, l.value, r.value)
        out.push({
          labels: result_labels_for_binop(op, l.labels, r.labels, m),
          ts_ms,
          value: val,
        })
      }
    }
  }
  out
}

///|
fn group_labels(labels : Labels, grouping : Grouping) -> Labels {
  match grouping {
    NoGroup => Labels::empty()
    By(names) => labels.keep_only(names)
    Without(names) => {
      let drop_list = names.copy()
      drop_list.push("__name__")
      labels.without_names(drop_list)
    }
  }
}

///|
fn compute_quantile(q : Double, values : Array[Double]) -> Double {
  if values.length() == 0 {
    return 0.0 / 0.0
  }
  if q < 0.0 {
    return -1.0 / 0.0
  }
  if q > 1.0 {
    return 1.0 / 0.0
  }
  let sorted = values.copy()
  sorted.sort_by(fn(a, b) { a.compare(b) })
  let n = sorted.length()
  if n == 1 {
    return sorted[0]
  }
  let rank = q * (n - 1).to_double()
  let lower = rank.floor().to_int()
  let upper = rank.ceil().to_int()
  let weight = rank - lower.to_double()
  sorted[lower] * (1.0 - weight) + sorted[upper] * weight
}

///|
fn eval_aggregation(
  op : AggOp,
  samples : Array[VectorSample],
  param : Value?,
  grouping : Grouping,
  ts_ms : Int64,
) -> Array[VectorSample] raise EvalError {
  if samples.length() == 0 {
    return []
  }

  // Group samples by canonical group signature
  let group_keys : Array[String] = []
  let group_lbls : Array[Labels] = []
  let group_items : Array[Array[VectorSample]] = []

  for i = 0; i < samples.length(); i = i + 1 {
    let s = samples[i]
    let gl = group_labels(s.labels, grouping)
    let sig = gl.signature()
    let mut idx = -1
    for j = 0; j < group_keys.length(); j = j + 1 {
      if group_keys[j] == sig {
        idx = j
        break
      }
    }
    if idx == -1 {
      group_keys.push(sig)
      group_lbls.push(gl)
      group_items.push([s])
    } else {
      group_items[idx].push(s)
    }
  }

  let out : Array[VectorSample] = []
  for g = 0; g < group_keys.length(); g = g + 1 {
    let gl = group_lbls[g]
    let items = group_items[g]
    let vals : Array[Double] = []
    for i = 0; i < items.length(); i = i + 1 {
      vals.push(items[i].value)
    }

    match op {
      Sum => {
        let mut acc = 0.0
        for i = 0; i < vals.length(); i = i + 1 {
          acc = acc + vals[i]
        }
        out.push({ labels: gl, ts_ms, value: acc, })
      }
      Avg => {
        let mut acc = 0.0
        for i = 0; i < vals.length(); i = i + 1 {
          acc = acc + vals[i]
        }
        out.push({ labels: gl, ts_ms, value: acc / vals.length().to_double(), })
      }
      Count =>
        out.push({ labels: gl, ts_ms, value: vals.length().to_double(), })
      Group => out.push({ labels: gl, ts_ms, value: 1.0, })
      Min => {
        let mut best = vals[0]
        for i = 1; i < vals.length(); i = i + 1 {
          if best.is_nan() || (!vals[i].is_nan() && vals[i] < best) {
            best = vals[i]
          }
        }
        out.push({ labels: gl, ts_ms, value: best, })
      }
      Max => {
        let mut best = vals[0]
        for i = 1; i < vals.length(); i = i + 1 {
          if best.is_nan() || (!vals[i].is_nan() && vals[i] > best) {
            best = vals[i]
          }
        }
        out.push({ labels: gl, ts_ms, value: best, })
      }
      Stdvar | Stddev => {
        let mut mean = 0.0
        for i = 0; i < vals.length(); i = i + 1 {
          mean = mean + vals[i]
        }
        mean = mean / vals.length().to_double()
        let mut var_acc = 0.0
        for i = 0; i < vals.length(); i = i + 1 {
          let d = vals[i] - mean
          var_acc = var_acc + d * d
        }
        let variance = var_acc / vals.length().to_double()
        let res = if op == Stddev { variance.sqrt() } else { variance }
        out.push({ labels: gl, ts_ms, value: res, })
      }
      Quantile => {
        let q = match param {
          Some(Scalar(v)) => v
          _ => raise EvalError("quantile() requires scalar parameter")
        }
        out.push({ labels: gl, ts_ms, value: compute_quantile(q, vals), })
      }
      Topk | Bottomk => {
        let k = match param {
          Some(Scalar(v)) => v.to_int()
          _ => raise EvalError("topk/bottomk requires scalar k parameter")
        }
        if k <= 0 {
          continue
        }
        let sorted = items.copy()
        if op == Topk {
          sorted.sort_by(fn(a, b) { b.value.compare(a.value) })
        } else {
          sorted.sort_by(fn(a, b) { a.value.compare(b.value) })
        }
        let limit = if k < sorted.length() { k } else { sorted.length() }
        for i = 0; i < limit; i = i + 1 {
          out.push(sorted[i])
        }
      }
      CountValues => {
        let lbl_name = match param {
          Some(StrVal(s)) => s
          _ => raise EvalError("count_values requires string label parameter")
        }
        let seen : Array[(String, Int32)] = []
        for i = 0; i < vals.length(); i = i + 1 {
          let vs = vals[i].to_string()
          let mut found = false
          for j = 0; j < seen.length(); j = j + 1 {
            if seen[j].0 == vs {
              seen[j] = (vs, seen[j].1 + 1)
              found = true
              break
            }
          }
          if !found {
            seen.push((vs, 1))
          }
        }
        for i = 0; i < seen.length(); i = i + 1 {
          out.push({
            labels: gl.set(lbl_name, seen[i].0),
            ts_ms,
            value: seen[i].1.to_double(),
          })
        }
      }
    }
  }
  out
}

///|
/// Prometheus extrapolated rate / increase / delta calculation with counter reset detection.
/// Uses exact selector `[range_start_ms, range_end_ms]` boundaries so `offset` and `@`
/// modifiers extrapolate identically to upstream Prometheus `promql/functions.go`.
fn extrapolated_rate(
  samples : Array[Sample],
  range_start_ms : Int64,
  range_end_ms : Int64,
  is_counter : Bool,
  is_rate : Bool,
) -> Double? {
  let range_ms = range_end_ms - range_start_ms
  if samples.length() < 2 || range_ms <= 0L {
    return None
  }
  let first = samples[0]
  let last = samples[samples.length() - 1]
  let mut result_val = last.value - first.value
  if is_counter {
    let mut correction = 0.0
    for i = 1; i < samples.length(); i = i + 1 {
      if samples[i].value < samples[i - 1].value {
        correction = correction + samples[i - 1].value
      }
    }
    result_val = result_val + correction
  }

  let sampled_interval = (last.ts_ms - first.ts_ms).to_double() / 1000.0
  if sampled_interval <= 0.0 {
    return None
  }
  let avg_interval = sampled_interval / (samples.length() - 1).to_double()
  let mut duration_to_start = (first.ts_ms - range_start_ms).to_double() /
    1000.0
  let mut duration_to_end = (range_end_ms - last.ts_ms).to_double() / 1000.0
  if duration_to_start < 0.0 {
    duration_to_start = 0.0
  }
  if duration_to_end < 0.0 {
    duration_to_end = 0.0
  }
  let extrapolate_threshold = avg_interval * 1.1

  let mut ext_to_start = duration_to_start
  if duration_to_start >= extrapolate_threshold {
    ext_to_start = avg_interval / 2.0
  }
  if is_counter && result_val > 0.0 && first.value >= 0.0 {
    let zero_cutoff = sampled_interval * (first.value / result_val)
    if ext_to_start > zero_cutoff {
      ext_to_start = zero_cutoff
    }
  }
  let mut ext_to_end = duration_to_end
  if duration_to_end >= extrapolate_threshold {
    ext_to_end = avg_interval / 2.0
  }
  let factor = (sampled_interval + ext_to_start + ext_to_end) / sampled_interval
  let extrapolated = result_val * factor
  if is_rate {
    Some(extrapolated / (range_ms.to_double() / 1000.0))
  } else {
    Some(extrapolated)
  }
}

///|
fn eval_histogram_quantile(
  q : Double,
  samples : Array[VectorSample],
  ts_ms : Int64,
) -> Array[VectorSample] {
  // Group buckets by all labels except "le" and "__name__"
  let keys : Array[String] = []
  let group_lbls : Array[Labels] = []
  let buckets : Array[Array[(Double, Double)]] = []

  for i = 0; i < samples.length(); i = i + 1 {
    let s = samples[i]
    let le_str = s.labels.get("le")
    if le_str == "" {
      continue
    }
    let upper = parse_float_str(le_str, 0) catch { _ => continue }
    let gl = s.labels.without_names(["le", "__name__"])
    let sig = gl.signature()
    let mut idx = -1
    for j = 0; j < keys.length(); j = j + 1 {
      if keys[j] == sig {
        idx = j
        break
      }
    }
    if idx == -1 {
      keys.push(sig)
      group_lbls.push(gl)
      buckets.push([(upper, s.value)])
    } else {
      buckets[idx].push((upper, s.value))
    }
  }

  let out : Array[VectorSample] = []
  for g = 0; g < keys.length(); g = g + 1 {
    let b = buckets[g]
    b.sort_by(fn(a, c) { a.0.compare(c.0) })
    if b.length() < 2 {
      out.push({ labels: group_lbls[g], ts_ms, value: 0.0 / 0.0, })
      continue
    }
    if q < 0.0 {
      out.push({ labels: group_lbls[g], ts_ms, value: -1.0 / 0.0, })
      continue
    }
    if q > 1.0 {
      out.push({ labels: group_lbls[g], ts_ms, value: 1.0 / 0.0, })
      continue
    }
    // Ensure monotonicity
    for i = 1; i < b.length(); i = i + 1 {
      if b[i].1 < b[i - 1].1 {
        b[i] = (b[i].0, b[i - 1].1)
      }
    }
    let total = b[b.length() - 1].1
    if total == 0.0 {
      out.push({ labels: group_lbls[g], ts_ms, value: 0.0 / 0.0, })
      continue
    }
    let rank = q * total
    let mut idx = 0
    while idx < b.length() - 1 && b[idx].1 < rank {
      idx = idx + 1
    }
    let res = if idx == b.length() - 1 {
      b[b.length() - 2].0
    } else if idx == 0 && b[0].0 <= 0.0 {
      b[0].0
    } else {
      let b_start = if idx == 0 { 0.0 } else { b[idx - 1].0 }
      let c_start = if idx == 0 { 0.0 } else { b[idx - 1].1 }
      let b_end = b[idx].0
      let c_end = b[idx].1
      if c_end == c_start {
        b_end
      } else {
        b_start + (b_end - b_start) * ((rank - c_start) / (c_end - c_start))
      }
    }
    out.push({ labels: group_lbls[g], ts_ms, value: res, })
  }
  out
}

///|
/// Convert Unix timestamp (seconds) to UTC (year, month 1..12, day 1..31,
/// day_of_week 0=Sun..6=Sat, hour 0..23, minute 0..59, days_in_month).
/// Uses Howard Hinnant's exact civil-from-days algorithm (zero external deps).
fn unix_to_utc(
  sec_f : Double,
) -> (Int32, Int32, Int32, Int32, Int32, Int32, Int32) {
  let sec = sec_f.floor().to_int64()
  let mut days = sec / 86400L
  let mut rem = sec % 86400L
  if rem < 0L {
    rem = rem + 86400L
    days = days - 1L
  }
  let hour = (rem / 3600L).to_int()
  let minute = (rem % 3600L / 60L).to_int()
  // 1970-01-01 was Thursday (4)
  let mut dow = ((days + 4L) % 7L).to_int()
  if dow < 0 {
    dow = dow + 7
  }
  let z = days + 719468L
  let era = (if z >= 0L { z } else { z - 146096L }) / 146097L
  let doe = z - era * 146097L
  let yoe = (doe - doe / 1460L + doe / 36524L - doe / 146096L) / 365L
  let mut y = (yoe + era * 400L).to_int()
  let doy = (doe - (365L * yoe + yoe / 4L - yoe / 100L)).to_int()
  let mp = (5 * doy + 2) / 153
  let d = doy - (153 * mp + 2) / 5 + 1
  let m = if mp < 10 { mp + 3 } else { mp - 9 }
  if m <= 2 {
    y = y + 1
  }
  let is_leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0
  let dim = match m {
    1 | 3 | 5 | 7 | 8 | 10 | 12 => 31
    4 | 6 | 9 | 11 => 30
    2 => if is_leap { 29 } else { 28 }
    _ => 30
  }
  (y, m, d, dow, hour, minute, dim)
}

///|
fn eval_function_call(
  tsdb : Tsdb,
  name : String,
  args : Array[Expr],
  eval_ts_ms : Int64,
  lookback_ms : Int64,
  eval_interval_ms : Int64,
  range_mode : RangeMode,
  q_start_ms : Int64,
  q_end_ms : Int64,
) -> Value raise EvalError {
  if name == "time" {
    return Scalar(eval_ts_ms.to_double() / 1000.0)
  }
  if name == "pi" {
    return Scalar(3.141592653589793)
  }
  if name == "timestamp" {
    if args.length() != 1 {
      raise EvalError("timestamp() expects 1 argument")
    }
    let vec = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Vector(v) => v
      _ => raise EvalError("timestamp() expects instant vector")
    }
    let out : Array[VectorSample] = []
    for i = 0; i < vec.length(); i = i + 1 {
      out.push({
        labels: vec[i].labels.drop("__name__"),
        ts_ms: eval_ts_ms,
        value: vec[i].ts_ms.to_double() / 1000.0,
      })
    }
    return Vector(out)
  }
  // Calendar date/time functions (0 args = current eval_ts, 1 arg = vector of unix seconds)
  if name == "year" ||
    name == "month" ||
    name == "day_of_month" ||
    name == "day_of_week" ||
    name == "days_in_month" ||
    name == "hour" ||
    name == "minute" {
    let input_samples : Array[VectorSample] = if args.length() == 0 {
      [
        {
          labels: Labels::empty(),
          ts_ms: eval_ts_ms,
          value: eval_ts_ms.to_double() / 1000.0,
        },
      ]
    } else if args.length() == 1 {
      match
        eval_instant(
          tsdb,
          args[0],
          eval_ts_ms,
          lookback_ms~,
          eval_interval_ms~,
          range_mode~,
        ) {
        Vector(v) => v
        _ => raise EvalError(name + "() expects instant vector argument")
      }
    } else {
      raise EvalError(name + "() expects 0 or 1 argument")
    }
    let out : Array[VectorSample] = []
    for i = 0; i < input_samples.length(); i = i + 1 {
      let s = input_samples[i]
      let (y, m, d, dow, h, min, dim) = unix_to_utc(s.value)
      let res = match name {
        "year" => y.to_double()
        "month" => m.to_double()
        "day_of_month" => d.to_double()
        "day_of_week" => dow.to_double()
        "days_in_month" => dim.to_double()
        "hour" => h.to_double()
        "minute" => min.to_double()
        _ => 0.0
      }
      out.push({
        labels: s.labels.drop("__name__"),
        ts_ms: eval_ts_ms,
        value: res,
      })
    }
    return Vector(out)
  }
  if name == "holt_winters" || name == "double_exponential_smoothing" {
    if args.length() != 3 {
      raise EvalError(name + "() expects 3 arguments: (range-vector, sf, tf)")
    }
    let matrix = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Matrix(m) => m
      _ => raise EvalError(name + "() arg 1 must be range vector")
    }
    let sf = match
      eval_instant_ctx(
        tsdb,
        args[1],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Scalar(v) => v
      _ => raise EvalError(name + "() sf must be scalar")
    }
    let tf = match
      eval_instant_ctx(
        tsdb,
        args[2],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Scalar(v) => v
      _ => raise EvalError(name + "() tf must be scalar")
    }
    if sf <= 0.0 || sf >= 1.0 || tf <= 0.0 || tf >= 1.0 {
      raise EvalError(name + "() requires 0 < sf < 1 and 0 < tf < 1")
    }
    let out : Array[VectorSample] = []
    for i = 0; i < matrix.length(); i = i + 1 {
      let pts = matrix[i].samples
      if pts.length() < 2 {
        continue
      }
      let mut s_val = pts[0].value
      let mut b_val = pts[1].value - pts[0].value
      for j = 1; j < pts.length(); j = j + 1 {
        let prev_s = s_val
        s_val = sf * pts[j].value + (1.0 - sf) * (prev_s + b_val)
        b_val = tf * (s_val - prev_s) + (1.0 - tf) * b_val
      }
      out.push({
        labels: matrix[i].labels.drop("__name__"),
        ts_ms: eval_ts_ms,
        value: s_val,
      })
    }
    return Vector(out)
  }
  if name == "predict_linear" {
    if args.length() != 2 {
      raise EvalError("predict_linear() expects 2 arguments")
    }
    let matrix = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Matrix(m) => m
      _ => raise EvalError("predict_linear() arg 1 must be range vector")
    }
    let horizon_s = match
      eval_instant_ctx(
        tsdb,
        args[1],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Scalar(v) => v
      _ => raise EvalError("predict_linear() arg 2 must be scalar seconds")
    }
    let out : Array[VectorSample] = []
    for i = 0; i < matrix.length(); i = i + 1 {
      let pts = matrix[i].samples
      if pts.length() < 2 {
        continue
      }
      let t_ref = eval_ts_ms.to_double() / 1000.0
      let n = pts.length().to_double()
      let mut sx = 0.0
      let mut sy = 0.0
      let mut sxx = 0.0
      let mut sxy = 0.0
      for j = 0; j < pts.length(); j = j + 1 {
        let x = pts[j].ts_ms.to_double() / 1000.0 - t_ref
        let y = pts[j].value
        sx = sx + x
        sy = sy + y
        sxx = sxx + x * x
        sxy = sxy + x * y
      }
      let denom = n * sxx - sx * sx
      if denom != 0.0 {
        let slope = (n * sxy - sx * sy) / denom
        let intercept = (sy - slope * sx) / n
        out.push({
          labels: matrix[i].labels.drop("__name__"),
          ts_ms: eval_ts_ms,
          value: slope * horizon_s + intercept,
        })
      }
    }
    return Vector(out)
  }
  if name == "quantile_over_time" {
    if args.length() != 2 {
      raise EvalError("quantile_over_time() expects 2 arguments")
    }
    let q = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Scalar(v) => v
      _ => raise EvalError("quantile_over_time() arg 1 must be scalar")
    }
    let matrix = match
      eval_instant_ctx(
        tsdb,
        args[1],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Matrix(m) => m
      _ => raise EvalError("quantile_over_time() arg 2 must be range vector")
    }
    let out : Array[VectorSample] = []
    for i = 0; i < matrix.length(); i = i + 1 {
      let pts = matrix[i].samples
      if pts.length() == 0 {
        continue
      }
      let vals : Array[Double] = []
      for j = 0; j < pts.length(); j = j + 1 {
        vals.push(pts[j].value)
      }
      out.push({
        labels: matrix[i].labels.drop("__name__"),
        ts_ms: eval_ts_ms,
        value: compute_quantile(q, vals),
      })
    }
    return Vector(out)
  }
  if name == "vector" {
    if args.length() != 1 {
      raise EvalError("vector() expects 1 argument")
    }
    match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Scalar(v) =>
        return Vector([
          { labels: Labels::empty(), ts_ms: eval_ts_ms, value: v, },
        ])
      _ => raise EvalError("vector() expects scalar argument")
    }
  }
  if name == "scalar" {
    if args.length() != 1 {
      raise EvalError("scalar() expects 1 argument")
    }
    match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Vector(v) =>
        if v.length() == 1 {
          return Scalar(v[0].value)
        } else {
          return Scalar(0.0 / 0.0)
        }
      _ => raise EvalError("scalar() expects instant vector")
    }
  }
  if name == "absent" {
    if args.length() != 1 {
      raise EvalError("absent() expects 1 argument")
    }
    match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Vector(v) =>
        if v.length() > 0 {
          return Vector([])
        } else {
          let lbls = absent_labels_from_arg(args[0])
          return Vector([{ labels: lbls, ts_ms: eval_ts_ms, value: 1.0, }])
        }
      _ => raise EvalError("absent() expects instant vector")
    }
  }

  // Range vector functions
  if name == "rate" ||
    name == "increase" ||
    name == "delta" ||
    name == "irate" ||
    name == "idelta" ||
    name == "deriv" ||
    name == "changes" ||
    name == "resets" ||
    name == "avg_over_time" ||
    name == "min_over_time" ||
    name == "max_over_time" ||
    name == "sum_over_time" ||
    name == "count_over_time" ||
    name == "last_over_time" ||
    name == "present_over_time" ||
    name == "stddev_over_time" ||
    name == "stdvar_over_time" ||
    name == "absent_over_time" {
    if args.length() != 1 {
      raise EvalError(name + "() expects 1 range-vector argument")
    }
    let (range_start_ms, range_end_ms) = range_bounds_for_expr(
      args[0],
      eval_ts_ms,
      q_start_ms,
      q_end_ms,
    )
    let matrix = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Matrix(m) => m
      _ => raise EvalError(name + "() requires a range vector")
    }
    if name == "absent_over_time" {
      if matrix.length() > 0 {
        return Vector([])
      }
      let lbls = absent_labels_from_arg(args[0])
      return Vector([{ labels: lbls, ts_ms: eval_ts_ms, value: 1.0, }])
    }

    let out : Array[VectorSample] = []
    for i = 0; i < matrix.length(); i = i + 1 {
      let s = matrix[i]
      let pts = s.samples
      if pts.length() == 0 {
        continue
      }
      let out_lbl = s.labels.drop("__name__")
      let maybe_val : Double? = match name {
        "rate" =>
          extrapolated_rate(pts, range_start_ms, range_end_ms, true, true)
        "increase" =>
          extrapolated_rate(pts, range_start_ms, range_end_ms, true, false)
        "delta" =>
          extrapolated_rate(pts, range_start_ms, range_end_ms, false, false)
        "irate" =>
          if pts.length() < 2 {
            None
          } else {
            let p1 = pts[pts.length() - 2]
            let p2 = pts[pts.length() - 1]
            let dt = (p2.ts_ms - p1.ts_ms).to_double() / 1000.0
            if dt <= 0.0 {
              None
            } else {
              let dv = if p2.value < p1.value {
                p2.value
              } else {
                p2.value - p1.value
              }
              Some(dv / dt)
            }
          }
        "idelta" =>
          if pts.length() < 2 {
            None
          } else {
            Some(pts[pts.length() - 1].value - pts[pts.length() - 2].value)
          }
        "deriv" =>
          if pts.length() < 2 {
            None
          } else {
            // Simple linear regression slope (per second)
            let t0 = pts[0].ts_ms.to_double() / 1000.0
            let n = pts.length().to_double()
            let mut sx = 0.0
            let mut sy = 0.0
            let mut sxx = 0.0
            let mut sxy = 0.0
            for j = 0; j < pts.length(); j = j + 1 {
              let x = pts[j].ts_ms.to_double() / 1000.0 - t0
              let y = pts[j].value
              sx = sx + x
              sy = sy + y
              sxx = sxx + x * x
              sxy = sxy + x * y
            }
            let denom = n * sxx - sx * sx
            if denom == 0.0 {
              None
            } else {
              Some((n * sxy - sx * sy) / denom)
            }
          }
        "changes" => {
          let mut cnt = 0
          for j = 1; j < pts.length(); j = j + 1 {
            if pts[j].value != pts[j - 1].value {
              cnt = cnt + 1
            }
          }
          Some(cnt.to_double())
        }
        "resets" => {
          let mut cnt = 0
          for j = 1; j < pts.length(); j = j + 1 {
            if pts[j].value < pts[j - 1].value {
              cnt = cnt + 1
            }
          }
          Some(cnt.to_double())
        }
        "sum_over_time" => {
          let mut acc = 0.0
          for j = 0; j < pts.length(); j = j + 1 {
            acc = acc + pts[j].value
          }
          Some(acc)
        }
        "avg_over_time" => {
          let mut acc = 0.0
          for j = 0; j < pts.length(); j = j + 1 {
            acc = acc + pts[j].value
          }
          Some(acc / pts.length().to_double())
        }
        "min_over_time" => {
          let mut best = pts[0].value
          for j = 1; j < pts.length(); j = j + 1 {
            if best.is_nan() || (!pts[j].value.is_nan() && pts[j].value < best) {
              best = pts[j].value
            }
          }
          Some(best)
        }
        "max_over_time" => {
          let mut best = pts[0].value
          for j = 1; j < pts.length(); j = j + 1 {
            if best.is_nan() || (!pts[j].value.is_nan() && pts[j].value > best) {
              best = pts[j].value
            }
          }
          Some(best)
        }
        "count_over_time" => Some(pts.length().to_double())
        "last_over_time" => Some(pts[pts.length() - 1].value)
        "present_over_time" => Some(1.0)
        "stddev_over_time" | "stdvar_over_time" => {
          let mut mean = 0.0
          for j = 0; j < pts.length(); j = j + 1 {
            mean = mean + pts[j].value
          }
          mean = mean / pts.length().to_double()
          let mut var_acc = 0.0
          for j = 0; j < pts.length(); j = j + 1 {
            let d = pts[j].value - mean
            var_acc = var_acc + d * d
          }
          let variance = var_acc / pts.length().to_double()
          Some(
            if name == "stddev_over_time" {
              variance.sqrt()
            } else {
              variance
            },
          )
        }
        _ => None
      }
      match maybe_val {
        Some(v) => out.push({ labels: out_lbl, ts_ms: eval_ts_ms, value: v, })
        None => ()
      }
    }
    return Vector(out)
  }

  // histogram_quantile(q, v)
  if name == "histogram_quantile" {
    if args.length() != 2 {
      raise EvalError("histogram_quantile() expects 2 arguments")
    }
    let q = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Scalar(v) => v
      _ => raise EvalError("histogram_quantile() first arg must be scalar")
    }
    let vec = match
      eval_instant_ctx(
        tsdb,
        args[1],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Vector(v) => v
      _ =>
        raise EvalError(
          "histogram_quantile() second arg must be instant vector",
        )
    }
    return Vector(eval_histogram_quantile(q, vec, eval_ts_ms))
  }

  // clamp / clamp_min / clamp_max
  if name == "clamp" {
    if args.length() != 3 {
      raise EvalError("clamp() expects 3 arguments")
    }
    let vec = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Vector(v) => v
      _ => raise EvalError("clamp() expects instant vector")
    }
    let lo = match
      eval_instant_ctx(
        tsdb,
        args[1],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Scalar(v) => v
      _ => raise EvalError("clamp() min must be scalar")
    }
    let hi = match
      eval_instant_ctx(
        tsdb,
        args[2],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Scalar(v) => v
      _ => raise EvalError("clamp() max must be scalar")
    }
    let out : Array[VectorSample] = []
    for i = 0; i < vec.length(); i = i + 1 {
      let mut v = vec[i].value
      if v < lo {
        v = lo
      }
      if v > hi {
        v = hi
      }
      out.push({
        labels: vec[i].labels.drop("__name__"),
        ts_ms: eval_ts_ms,
        value: v,
      })
    }
    return Vector(out)
  }
  if name == "clamp_min" || name == "clamp_max" {
    if args.length() != 2 {
      raise EvalError(name + "() expects 2 arguments")
    }
    let vec = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Vector(v) => v
      _ => raise EvalError(name + "() expects instant vector")
    }
    let bound = match
      eval_instant_ctx(
        tsdb,
        args[1],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Scalar(v) => v
      _ => raise EvalError(name + "() bound must be scalar")
    }
    let out : Array[VectorSample] = []
    for i = 0; i < vec.length(); i = i + 1 {
      let v = if name == "clamp_min" {
        if vec[i].value < bound {
          bound
        } else {
          vec[i].value
        }
      } else if vec[i].value > bound {
        bound
      } else {
        vec[i].value
      }
      out.push({
        labels: vec[i].labels.drop("__name__"),
        ts_ms: eval_ts_ms,
        value: v,
      })
    }
    return Vector(out)
  }

  // label_replace(v, dst_label, replacement, src_label, regex)
  if name == "label_replace" {
    if args.length() != 5 {
      raise EvalError("label_replace() expects 5 arguments")
    }
    let vec = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Vector(v) => v
      _ => raise EvalError("label_replace() arg 1 must be instant vector")
    }
    let dst = match
      eval_instant_ctx(
        tsdb,
        args[1],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      StrVal(s) => s
      _ => raise EvalError("label_replace() dst_label must be string")
    }
    let rep = match
      eval_instant_ctx(
        tsdb,
        args[2],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      StrVal(s) => s
      _ => raise EvalError("label_replace() replacement must be string")
    }
    let src = match
      eval_instant_ctx(
        tsdb,
        args[3],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      StrVal(s) => s
      _ => raise EvalError("label_replace() src_label must be string")
    }
    let pat = match
      eval_instant_ctx(
        tsdb,
        args[4],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      StrVal(s) => s
      _ => raise EvalError("label_replace() regex must be string")
    }
    let out : Array[VectorSample] = []
    for i = 0; i < vec.length(); i = i + 1 {
      let s = vec[i]
      let src_val = s.labels.get(src)
      let new_lbls = match regex_replace_full(pat, src_val, rep) {
        Some(v) => s.labels.set(dst, v)
        None => s.labels
      }
      out.push({ labels: new_lbls, ts_ms: eval_ts_ms, value: s.value, })
    }
    return Vector(out)
  }

  // label_join(v, dst_label, separator, src_label1, ...)
  if name == "label_join" {
    if args.length() < 4 {
      raise EvalError("label_join() expects at least 4 arguments")
    }
    let vec = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Vector(v) => v
      _ => raise EvalError("label_join() arg 1 must be instant vector")
    }
    let dst = match
      eval_instant_ctx(
        tsdb,
        args[1],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      StrVal(s) => s
      _ => raise EvalError("label_join() dst_label must be string")
    }
    let sep = match
      eval_instant_ctx(
        tsdb,
        args[2],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      StrVal(s) => s
      _ => raise EvalError("label_join() separator must be string")
    }
    let srcs : Array[String] = []
    for k = 3; k < args.length(); k = k + 1 {
      match
        eval_instant_ctx(
          tsdb,
          args[k],
          eval_ts_ms,
          lookback_ms,
          eval_interval_ms,
          range_mode,
          q_start_ms,
          q_end_ms,
        ) {
        StrVal(s) => srcs.push(s)
        _ => raise EvalError("label_join() src_label must be string")
      }
    }
    let out : Array[VectorSample] = []
    for i = 0; i < vec.length(); i = i + 1 {
      let vals : Array[String] = []
      for k = 0; k < srcs.length(); k = k + 1 {
        vals.push(vec[i].labels.get(srcs[k]))
      }
      out.push({
        labels: vec[i].labels.set(dst, join_strings(vals, sep)),
        ts_ms: eval_ts_ms,
        value: vec[i].value,
      })
    }
    return Vector(out)
  }

  // sort / sort_desc
  if name == "sort" || name == "sort_desc" {
    if args.length() != 1 {
      raise EvalError(name + "() expects 1 argument")
    }
    let vec = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Vector(v) => v.copy()
      _ => raise EvalError(name + "() expects instant vector")
    }
    if name == "sort" {
      vec.sort_by(fn(a, b) { a.value.compare(b.value) })
    } else {
      vec.sort_by(fn(a, b) { b.value.compare(a.value) })
    }
    return Vector(vec)
  }

  // Unary math functions on instant vectors (plus optional precision for round)
  if name == "abs" ||
    name == "ceil" ||
    name == "floor" ||
    name == "round" ||
    name == "sqrt" ||
    name == "exp" ||
    name == "ln" ||
    name == "log2" ||
    name == "log10" ||
    name == "sgn" ||
    name == "sin" ||
    name == "cos" ||
    name == "tan" ||
    name == "deg" ||
    name == "rad" {
    if args.length() < 1 {
      raise EvalError(name + "() expects at least 1 argument")
    }
    let vec = match
      eval_instant_ctx(
        tsdb,
        args[0],
        eval_ts_ms,
        lookback_ms,
        eval_interval_ms,
        range_mode,
        q_start_ms,
        q_end_ms,
      ) {
      Vector(v) => v
      _ => raise EvalError(name + "() expects instant vector")
    }
    let to_nearest = if name == "round" && args.length() == 2 {
      match
        eval_instant_ctx(
          tsdb,
          args[1],
          eval_ts_ms,
          lookback_ms,
          eval_interval_ms,
          range_mode,
          q_start_ms,
          q_end_ms,
        ) {
        Scalar(s) => s
        _ => 1.0
      }
    } else {
      1.0
    }
    let out : Array[VectorSample] = []
    for i = 0; i < vec.length(); i = i + 1 {
      let x = vec[i].value
      let y = match name {
        "abs" => x.abs()
        "ceil" => x.ceil()
        "floor" => x.floor()
        "round" => (x / to_nearest).round() * to_nearest
        "sqrt" => x.sqrt()
        "exp" => @math.exp(x)
        "ln" => @math.ln(x)
        "log2" => @math.log2(x)
        "log10" => @math.log10(x)
        "sgn" => if x > 0.0 { 1.0 } else if x < 0.0 { -1.0 } else { 0.0 }
        "sin" => @math.sin(x)
        "cos" => @math.cos(x)
        "tan" => @math.tan(x)
        "deg" => x * 180.0 / 3.141592653589793
        "rad" => x * 3.141592653589793 / 180.0
        _ => x
      }
      out.push({
        labels: vec[i].labels.drop("__name__"),
        ts_ms: eval_ts_ms,
        value: y,
      })
    }
    return Vector(out)
  }

  raise EvalError("unsupported PromQL function: " + name)
}

///|
fn eval_instant_ctx(
  tsdb : Tsdb,
  expr : Expr,
  eval_ts_ms : Int64,
  lookback_ms : Int64,
  eval_interval_ms : Int64,
  range_mode : RangeMode,
  q_start_ms : Int64,
  q_end_ms : Int64,
) -> Value raise EvalError {
  match expr {
    NumberLiteral(v) => Scalar(v)
    StringLiteral(s) => StrVal(s)
    ParenExpr(inner) =>
      eval_instant_ctx(
        tsdb, inner, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms,
        q_end_ms,
      )
    UnaryExpr(op, inner) => {
      let v = eval_instant_ctx(
        tsdb, inner, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms,
        q_end_ms,
      )
      match op {
        Pos => v
        Neg =>
          match v {
            Scalar(x) => Scalar(-x)
            Vector(samples) => {
              let out : Array[VectorSample] = []
              for i = 0; i < samples.length(); i = i + 1 {
                out.push({
                  labels: samples[i].labels.drop("__name__"),
                  ts_ms: eval_ts_ms,
                  value: -samples[i].value,
                })
              }
              Vector(out)
            }
            _ =>
              raise EvalError("unary negation only applies to scalar or vector")
          }
      }
    }
    VectorSelector(metric, matchers, offset_ms, at_ms) => {
      let base_ts = resolve_at_ts(at_ms, eval_ts_ms, q_start_ms, q_end_ms)
      let ref_ts = base_ts - offset_ms
      let min_ts = ref_ts - lookback_ms
      let matched = tsdb.select(metric, matchers)
      let out : Array[VectorSample] = []
      for i = 0; i < matched.length(); i = i + 1 {
        let s = matched[i]
        let mut best : Sample? = None
        for j = 0; j < s.samples.length(); j = j + 1 {
          let pt = s.samples[j]
          let in_win = match range_mode {
            PromV3LeftOpen => pt.ts_ms > min_ts && pt.ts_ms <= ref_ts
            PromV2Closed => pt.ts_ms >= min_ts && pt.ts_ms <= ref_ts
          }
          if in_win {
            best = Some(pt)
          }
        }
        let mut latest_stale : Int64? = None
        for j = 0; j < s.stale_ts.length(); j = j + 1 {
          let st = s.stale_ts[j]
          let in_win = match range_mode {
            PromV3LeftOpen => st > min_ts && st <= ref_ts
            PromV2Closed => st >= min_ts && st <= ref_ts
          }
          if in_win {
            latest_stale = Some(st)
          }
        }
        match best {
          Some(pt) => {
            let is_stale = match latest_stale {
              Some(st) => st >= pt.ts_ms
              None => false
            }
            if !is_stale {
              out.push({ labels: s.labels, ts_ms: pt.ts_ms, value: pt.value, })
            }
          }
          None => ()
        }
      }
      Vector(out)
    }
    MatrixSelector(metric, matchers, range_ms, offset_ms, at_ms) => {
      let base_ts = resolve_at_ts(at_ms, eval_ts_ms, q_start_ms, q_end_ms)
      let end_ts = base_ts - offset_ms
      let start_ts = end_ts - range_ms
      let matched = tsdb.select(metric, matchers)
      let out : Array[MatrixSeries] = []
      for i = 0; i < matched.length(); i = i + 1 {
        let s = matched[i]
        let pts : Array[Sample] = []
        for j = 0; j < s.samples.length(); j = j + 1 {
          let pt = s.samples[j]
          let in_win = match range_mode {
            PromV3LeftOpen => pt.ts_ms > start_ts && pt.ts_ms <= end_ts
            PromV2Closed => pt.ts_ms >= start_ts && pt.ts_ms <= end_ts
          }
          if in_win {
            pts.push(pt)
          }
        }
        if pts.length() > 0 {
          out.push({ labels: s.labels, samples: pts, })
        }
      }
      Matrix(out)
    }
    SubqueryExpr(inner, range_ms, step_ms, offset_ms, at_ms) => {
      let base_ts = resolve_at_ts(at_ms, eval_ts_ms, q_start_ms, q_end_ms)
      let end_ts = base_ts - offset_ms
      let raw_start = end_ts - range_ms
      let step = if step_ms > 0L {
        step_ms
      } else if eval_interval_ms > 0L {
        eval_interval_ms
      } else {
        60000L
      }
      let aligned_start = match range_mode {
        PromV3LeftOpen => ceil_to_step(raw_start + 1L, step)
        PromV2Closed => ceil_to_step(raw_start, step)
      }
      let outer_start = if q_start_ms == unset_bound_sentinel {
        eval_ts_ms
      } else {
        q_start_ms
      }
      let outer_end = if q_end_ms == unset_bound_sentinel {
        eval_ts_ms
      } else {
        q_end_ms
      }
      Matrix(
        eval_range_ctx(
          tsdb, inner, aligned_start, end_ts, step, lookback_ms, eval_interval_ms,
          range_mode, outer_start, outer_end,
        ),
      )
    }
    BinaryExpr(op, lhs_expr, rhs_expr, m) => {
      let lv = eval_instant_ctx(
        tsdb, lhs_expr, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms,
        q_end_ms,
      )
      let rv = eval_instant_ctx(
        tsdb, rhs_expr, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms,
        q_end_ms,
      )
      match (lv, rv) {
        (Scalar(a), Scalar(b)) => Scalar(eval_scalar_binop(op, a, b))
        (Vector(vs), Scalar(b)) => {
          let out : Array[VectorSample] = []
          for i = 0; i < vs.length(); i = i + 1 {
            let s = vs[i]
            if op.is_comparison() {
              let ok = cmp_passes(op, s.value, b)
              if m.return_bool {
                out.push({
                  labels: s.labels.drop("__name__"),
                  ts_ms: eval_ts_ms,
                  value: if ok {
                    1.0
                  } else {
                    0.0
                  },
                })
              } else if ok {
                out.push({
                  labels: s.labels,
                  ts_ms: eval_ts_ms,
                  value: s.value,
                })
              }
            } else {
              out.push({
                labels: s.labels.drop("__name__"),
                ts_ms: eval_ts_ms,
                value: eval_scalar_binop(op, s.value, b),
              })
            }
          }
          Vector(out)
        }
        (Scalar(a), Vector(vs)) => {
          let out : Array[VectorSample] = []
          for i = 0; i < vs.length(); i = i + 1 {
            let s = vs[i]
            if op.is_comparison() {
              let ok = cmp_passes(op, a, s.value)
              if m.return_bool {
                out.push({
                  labels: s.labels.drop("__name__"),
                  ts_ms: eval_ts_ms,
                  value: if ok {
                    1.0
                  } else {
                    0.0
                  },
                })
              } else if ok {
                out.push({
                  labels: s.labels,
                  ts_ms: eval_ts_ms,
                  value: s.value,
                })
              }
            } else {
              out.push({
                labels: s.labels.drop("__name__"),
                ts_ms: eval_ts_ms,
                value: eval_scalar_binop(op, a, s.value),
              })
            }
          }
          Vector(out)
        }
        (Vector(lvec), Vector(rvec)) =>
          Vector(eval_vector_binop(op, lvec, rvec, m, eval_ts_ms))
        _ =>
          raise EvalError(
            "binary operation requires scalar or instant vector operands",
          )
      }
    }
    AggregateExpr(op, inner, param_expr, grouping) => {
      let inner_val = eval_instant_ctx(
        tsdb, inner, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms,
        q_end_ms,
      )
      let samples = match inner_val {
        Vector(v) => v
        _ => raise EvalError("aggregation requires an instant vector")
      }
      let param_val : Value? = match param_expr {
        Some(pe) =>
          Some(
            eval_instant_ctx(
              tsdb, pe, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms,
              q_end_ms,
            ),
          )
        None => None
      }
      Vector(eval_aggregation(op, samples, param_val, grouping, eval_ts_ms))
    }
    CallExpr(name, args) =>
      eval_function_call(
        tsdb, name, args, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode,
        q_start_ms, q_end_ms,
      )
  }
}

///|
fn eval_range_ctx(
  tsdb : Tsdb,
  expr : Expr,
  start_ms : Int64,
  end_ms : Int64,
  step_ms : Int64,
  lookback_ms : Int64,
  eval_interval_ms : Int64,
  range_mode : RangeMode,
  q_start_ms : Int64,
  q_end_ms : Int64,
) -> Array[MatrixSeries] raise EvalError {
  if step_ms <= 0L {
    raise EvalError("step_ms must be positive")
  }
  let sigs : Array[String] = []
  let out : Array[MatrixSeries] = []
  let mut t = start_ms
  while t <= end_ms {
    let val = eval_instant_ctx(
      tsdb, expr, t, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms,
    )
    let pts : Array[VectorSample] = match val {
      Vector(v) => v
      Scalar(x) => [{ labels: Labels::empty(), ts_ms: t, value: x, }]
      _ => []
    }
    for i = 0; i < pts.length(); i = i + 1 {
      let p = pts[i]
      let sig = p.labels.signature()
      let mut idx = -1
      for j = 0; j < sigs.length(); j = j + 1 {
        if sigs[j] == sig {
          idx = j
          break
        }
      }
      if idx == -1 {
        sigs.push(sig)
        out.push({ labels: p.labels, samples: [{ ts_ms: t, value: p.value, }], })
      } else {
        out[idx].samples.push({ ts_ms: t, value: p.value, })
      }
    }
    t = t + step_ms
  }
  out
}

///|
/// Evaluate a PromQL AST at a single instant timestamp (milliseconds).
/// Defaults to Prometheus v3.0 left-open, right-closed `(start, end]` semantics (`PromV3LeftOpen`).
pub fn eval_instant(
  tsdb : Tsdb,
  expr : Expr,
  eval_ts_ms : Int64,
  lookback_ms~ : Int64 = 300000L,
  eval_interval_ms~ : Int64 = 60000L,
  range_mode~ : RangeMode = PromV3LeftOpen,
) -> Value raise EvalError {
  eval_instant_ctx(
    tsdb, expr, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, eval_ts_ms,
    eval_ts_ms,
  )
}

///|
/// Evaluate a PromQL query across a time range [start_ms, end_ms] with step_ms.
pub fn eval_range(
  tsdb : Tsdb,
  expr : Expr,
  start_ms : Int64,
  end_ms : Int64,
  step_ms : Int64,
  lookback_ms~ : Int64 = 300000L,
  eval_interval_ms~ : Int64 = 60000L,
  range_mode~ : RangeMode = PromV3LeftOpen,
) -> Array[MatrixSeries] raise EvalError {
  eval_range_ctx(
    tsdb, expr, start_ms, end_ms, step_ms, lookback_ms, eval_interval_ms, range_mode,
    start_ms, end_ms,
  )
}

///|
/// Convenience helper: parse + evaluate a PromQL query string in one step.
pub fn query_instant(
  tsdb : Tsdb,
  promql : String,
  eval_ts_ms : Int64,
  lookback_ms~ : Int64 = 300000L,
  eval_interval_ms~ : Int64 = 60000L,
  range_mode~ : RangeMode = PromV3LeftOpen,
) -> Value raise {
  let ast = parse(promql)
  eval_instant(
    tsdb,
    ast,
    eval_ts_ms,
    lookback_ms~,
    eval_interval_ms~,
    range_mode~,
  )
}
