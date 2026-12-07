///|
/// PromQL AST, operators, matchers, and canonical formatter.

///|
#derive(Eq, Debug)
pub(all) enum MatchOp {
  Eq // =
  Neq // !=
  Re // =~
  Nre // !~
}

///|
#derive(Eq, Debug)
pub(all) struct LabelMatcher {
  name : String
  op : MatchOp
  value : String
}

///|
#derive(Eq, Debug)
pub(all) enum UnaryOp {
  Pos
  Neg
}

///|
#derive(Eq, Debug)
pub(all) enum BinOp {
  Add
  Sub
  Mul
  Div
  Mod
  Pow
  Eq
  Neq
  Lt
  Lte
  Gt
  Gte
  And
  Or
  Unless
}

///|
#derive(Eq, Debug)
pub(all) enum AggOp {
  Sum
  Min
  Max
  Avg
  Count
  Stddev
  Stdvar
  Topk
  Bottomk
  Quantile
  CountValues
  Group
}

///|
#derive(Eq, Debug)
pub(all) enum Grouping {
  NoGroup
  By(Array[String])
  Without(Array[String])
}

///|
#derive(Eq, Debug)
pub(all) enum Card {
  OneToOne
  ManyToOne
  OneToMany
  ManyToMany
}

///|
#derive(Eq, Debug)
pub(all) struct VectorMatching {
  card : Card
  on : Bool
  matching_labels : Array[String]
  include_labels : Array[String]
  return_bool : Bool
}

///|
pub fn VectorMatching::default() -> VectorMatching {
  {
    card: OneToOne,
    on: false,
    matching_labels: [],
    include_labels: [],
    return_bool: false,
  }
}

///|
#derive(Eq, Debug)
pub(all) enum Expr {
  NumberLiteral(Double)
  StringLiteral(String)
  VectorSelector(String, Array[LabelMatcher], Int64, Int64?)
  MatrixSelector(String, Array[LabelMatcher], Int64, Int64, Int64?)
  SubqueryExpr(Expr, Int64, Int64, Int64, Int64?)
  UnaryExpr(UnaryOp, Expr)
  BinaryExpr(BinOp, Expr, Expr, VectorMatching)
  AggregateExpr(AggOp, Expr, Expr?, Grouping)
  CallExpr(String, Array[Expr])
  ParenExpr(Expr)
}

///|
pub fn BinOp::is_comparison(self : BinOp) -> Bool {
  match self {
    Eq | Neq | Lt | Lte | Gt | Gte => true
    _ => false
  }
}

///|
pub fn BinOp::is_set(self : BinOp) -> Bool {
  match self {
    And | Or | Unless => true
    _ => false
  }
}

///|
pub fn BinOp::symbol(self : BinOp) -> String {
  match self {
    Add => "+"
    Sub => "-"
    Mul => "*"
    Div => "/"
    Mod => "%"
    Pow => "^"
    Eq => "=="
    Neq => "!="
    Lt => "<"
    Lte => "<="
    Gt => ">"
    Gte => ">="
    And => "and"
    Or => "or"
    Unless => "unless"
  }
}

///|
pub fn AggOp::keyword(self : AggOp) -> String {
  match self {
    Sum => "sum"
    Min => "min"
    Max => "max"
    Avg => "avg"
    Count => "count"
    Stddev => "stddev"
    Stdvar => "stdvar"
    Topk => "topk"
    Bottomk => "bottomk"
    Quantile => "quantile"
    CountValues => "count_values"
    Group => "group"
  }
}

///|
pub fn MatchOp::symbol(self : MatchOp) -> String {
  match self {
    Eq => "="
    Neq => "!="
    Re => "=~"
    Nre => "!~"
  }
}

///|
pub fn format_duration(ms : Int64) -> String {
  if ms == 0L {
    return "0s"
  }
  let mut rem = if ms < 0L { -ms } else { ms }
  let neg = ms < 0L
  let buf = StringBuilder()
  if neg {
    buf.write_char('-')
  }
  let units : Array[(Int64, String)] = [
    (31536000000L, "y"),
    (604800000L, "w"),
    (86400000L, "d"),
    (3600000L, "h"),
    (60000L, "m"),
    (1000L, "s"),
    (1L, "ms"),
  ]
  for i = 0; i < units.length(); i = i + 1 {
    let (u, name) = units[i]
    if rem >= u {
      let q = rem / u
      rem = rem % u
      buf.write_string(q.to_string())
      buf.write_string(name)
    }
  }
  buf.to_string()
}

///|
fn format_matchers(metric : String, matchers : Array[LabelMatcher]) -> String {
  let buf = StringBuilder()
  buf.write_string(metric)
  if matchers.length() > 0 {
    buf.write_char('{')
    for i = 0; i < matchers.length(); i = i + 1 {
      if i > 0 {
        buf.write_string(", ")
      }
      let m = matchers[i]
      buf.write_string(m.name)
      buf.write_string(m.op.symbol())
      buf.write_char('"')
      buf.write_string(escape_string(m.value))
      buf.write_char('"')
    }
    buf.write_char('}')
  }
  buf.to_string()
}

///|
fn escape_string(s : String) -> String {
  let buf = StringBuilder()
  for ch in s {
    match ch {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\t' => buf.write_string("\\t")
      _ => buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
/// Internal sentinel values encoding `@ start()` and `@ end()` inside `at_ms : Int64?`.
let at_start_sentinel : Int64 = -9223372036854775807L

///|
let at_end_sentinel : Int64 = -9223372036854775806L

///|
fn format_modifiers(offset_ms : Int64, at_ms : Int64?) -> String {
  let buf = StringBuilder()
  match at_ms {
    Some(ts) =>
      if ts == at_start_sentinel {
        buf.write_string(" @ start()")
      } else if ts == at_end_sentinel {
        buf.write_string(" @ end()")
      } else {
        buf.write_string(" @ ")
        buf.write_string((ts / 1000L).to_string())
      }
    None => ()
  }
  if offset_ms != 0L {
    buf.write_string(" offset ")
    buf.write_string(format_duration(offset_ms))
  }
  buf.to_string()
}

///|
fn join_strings(items : Array[String], sep : String) -> String {
  let buf = StringBuilder()
  for i = 0; i < items.length(); i = i + 1 {
    if i > 0 {
      buf.write_string(sep)
    }
    buf.write_string(items[i])
  }
  buf.to_string()
}

///|
pub fn format_expr(expr : Expr) -> String {
  match expr {
    NumberLiteral(v) => v.to_string()
    StringLiteral(s) => "\"" + escape_string(s) + "\""
    VectorSelector(metric, matchers, offset_ms, at_ms) =>
      format_matchers(metric, matchers) + format_modifiers(offset_ms, at_ms)
    MatrixSelector(metric, matchers, range_ms, offset_ms, at_ms) =>
      format_matchers(metric, matchers) +
      "[" +
      format_duration(range_ms) +
      "]" +
      format_modifiers(offset_ms, at_ms)
    SubqueryExpr(inner, range_ms, step_ms, offset_ms, at_ms) => {
      let step_part = if step_ms > 0L { format_duration(step_ms) } else { "" }
      format_expr(inner) +
      "[" +
      format_duration(range_ms) +
      ":" +
      step_part +
      "]" +
      format_modifiers(offset_ms, at_ms)
    }
    UnaryExpr(op, inner) => {
      let s = match op {
        Pos => "+"
        Neg => "-"
      }
      s + format_expr(inner)
    }
    BinaryExpr(op, lhs, rhs, m) => {
      let buf = StringBuilder()
      buf.write_string(format_expr(lhs))
      buf.write_char(' ')
      buf.write_string(op.symbol())
      if m.return_bool {
        buf.write_string(" bool")
      }
      if m.on {
        buf.write_string(" on(")
        buf.write_string(join_strings(m.matching_labels, ", "))
        buf.write_char(')')
      } else if m.matching_labels.length() > 0 {
        buf.write_string(" ignoring(")
        buf.write_string(join_strings(m.matching_labels, ", "))
        buf.write_char(')')
      }
      match m.card {
        ManyToOne => {
          buf.write_string(" group_left(")
          buf.write_string(join_strings(m.include_labels, ", "))
          buf.write_char(')')
        }
        OneToMany => {
          buf.write_string(" group_right(")
          buf.write_string(join_strings(m.include_labels, ", "))
          buf.write_char(')')
        }
        _ => ()
      }
      buf.write_char(' ')
      buf.write_string(format_expr(rhs))
      buf.to_string()
    }
    AggregateExpr(op, inner, param, grouping) => {
      let buf = StringBuilder()
      buf.write_string(op.keyword())
      match grouping {
        By(labels) => {
          buf.write_string(" by (")
          buf.write_string(join_strings(labels, ", "))
          buf.write_char(')')
        }
        Without(labels) => {
          buf.write_string(" without (")
          buf.write_string(join_strings(labels, ", "))
          buf.write_char(')')
        }
        NoGroup => ()
      }
      buf.write_char('(')
      match param {
        Some(p) => {
          buf.write_string(format_expr(p))
          buf.write_string(", ")
        }
        None => ()
      }
      buf.write_string(format_expr(inner))
      buf.write_char(')')
      buf.to_string()
    }
    CallExpr(name, args) => {
      let formatted : Array[String] = []
      for i = 0; i < args.length(); i = i + 1 {
        formatted.push(format_expr(args[i]))
      }
      name + "(" + join_strings(formatted, ", ") + ")"
    }
    ParenExpr(inner) => "(" + format_expr(inner) + ")"
  }
}
