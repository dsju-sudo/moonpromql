///|
/// PromQL AST Optimizer & Complexity Analyzer:
/// Performs algebraic constant folding, unary simplification, redundant
/// parenthesis removal, matcher normalization, and query complexity estimation.

///|
#derive(Eq, Debug)
pub(all) struct QueryComplexity {
  node_count : Int32
  max_depth : Int32
  selector_count : Int32
  regex_matcher_count : Int32
  subquery_count : Int32
}

///|
fn compute_complexity(expr : Expr, depth : Int32) -> QueryComplexity {
  match expr {
    NumberLiteral(_) | StringLiteral(_) =>
      {
        node_count: 1,
        max_depth: depth,
        selector_count: 0,
        regex_matcher_count: 0,
        subquery_count: 0,
      }
    VectorSelector(_, matchers, _, _) | MatrixSelector(_, matchers, _, _, _) => {
      let mut re_cnt = 0
      for i = 0; i < matchers.length(); i = i + 1 {
        if matchers[i].op == Re || matchers[i].op == Nre {
          re_cnt = re_cnt + 1
        }
      }
      {
        node_count: 1,
        max_depth: depth,
        selector_count: 1,
        regex_matcher_count: re_cnt,
        subquery_count: 0,
      }
    }
    ParenExpr(inner) | UnaryExpr(_, inner) => {
      let c = compute_complexity(inner, depth + 1)
      { ..c, node_count: c.node_count + 1, }
    }
    SubqueryExpr(inner, _, _, _, _) => {
      let c = compute_complexity(inner, depth + 1)
      {
        ..c,
        node_count: c.node_count + 1,
        subquery_count: c.subquery_count + 1,
      }
    }
    BinaryExpr(_, lhs, rhs, _) => {
      let a = compute_complexity(lhs, depth + 1)
      let b = compute_complexity(rhs, depth + 1)
      {
        node_count: 1 + a.node_count + b.node_count,
        max_depth: if a.max_depth > b.max_depth {
          a.max_depth
        } else {
          b.max_depth
        },
        selector_count: a.selector_count + b.selector_count,
        regex_matcher_count: a.regex_matcher_count + b.regex_matcher_count,
        subquery_count: a.subquery_count + b.subquery_count,
      }
    }
    AggregateExpr(_, inner, param, _) => {
      let a = compute_complexity(inner, depth + 1)
      match param {
        Some(p) => {
          let b = compute_complexity(p, depth + 1)
          {
            node_count: 1 + a.node_count + b.node_count,
            max_depth: if a.max_depth > b.max_depth {
              a.max_depth
            } else {
              b.max_depth
            },
            selector_count: a.selector_count + b.selector_count,
            regex_matcher_count: a.regex_matcher_count + b.regex_matcher_count,
            subquery_count: a.subquery_count + b.subquery_count,
          }
        }
        None => { ..a, node_count: a.node_count + 1, }
      }
    }
    CallExpr(_, args) => {
      let mut nodes = 1
      let mut max_d = depth
      let mut sels = 0
      let mut regs = 0
      let mut subs = 0
      for i = 0; i < args.length(); i = i + 1 {
        let c = compute_complexity(args[i], depth + 1)
        nodes = nodes + c.node_count
        if c.max_depth > max_d {
          max_d = c.max_depth
        }
        sels = sels + c.selector_count
        regs = regs + c.regex_matcher_count
        subs = subs + c.subquery_count
      }
      {
        node_count: nodes,
        max_depth: max_d,
        selector_count: sels,
        regex_matcher_count: regs,
        subquery_count: subs,
      }
    }
  }
}

///|
/// Measure structural complexity metrics of a PromQL AST.
pub fn analyze_complexity(expr : Expr) -> QueryComplexity {
  compute_complexity(expr, 1)
}

///|
fn lex_compare(a : String, b : String) -> Int32 {
  let ca = a.to_array()
  let cb = b.to_array()
  let n = if ca.length() < cb.length() { ca.length() } else { cb.length() }
  for i = 0; i < n; i = i + 1 {
    if ca[i] != cb[i] {
      return ca[i].to_int() - cb[i].to_int()
    }
  }
  ca.length() - cb.length()
}

///|
fn normalize_matchers(matchers : Array[LabelMatcher]) -> Array[LabelMatcher] {
  let out : Array[LabelMatcher] = []
  for i = 0; i < matchers.length(); i = i + 1 {
    let m = matchers[i]
    // Deduplicate identical matchers
    if !out.contains(m) {
      out.push(m)
    }
  }
  out.sort_by(fn(a, b) {
    let c = lex_compare(a.name, b.name)
    if c != 0 {
      c
    } else {
      lex_compare(a.value, b.value)
    }
  })
  out
}

///|
/// Optimize a PromQL AST via constant folding, identity elimination,
/// double-negation simplification, and matcher canonicalization.
pub fn optimize_expr(expr : Expr) -> Expr {
  match expr {
    NumberLiteral(_) | StringLiteral(_) => expr
    VectorSelector(m, matchers, off, at) =>
      VectorSelector(m, normalize_matchers(matchers), off, at)
    MatrixSelector(m, matchers, r, off, at) =>
      MatrixSelector(m, normalize_matchers(matchers), r, off, at)
    SubqueryExpr(inner, r, s, off, at) =>
      SubqueryExpr(optimize_expr(inner), r, s, off, at)
    ParenExpr(inner) =>
      match optimize_expr(inner) {
        NumberLiteral(v) => NumberLiteral(v)
        StringLiteral(s) => StringLiteral(s)
        VectorSelector(m, ms, off, at) => VectorSelector(m, ms, off, at)
        MatrixSelector(m, ms, r, off, at) => MatrixSelector(m, ms, r, off, at)
        CallExpr(n, args) => CallExpr(n, args)
        other => ParenExpr(other)
      }
    UnaryExpr(op, inner) => {
      let opt = optimize_expr(inner)
      match (op, opt) {
        (Pos, x) => x
        (Neg, NumberLiteral(v)) => NumberLiteral(-v)
        (Neg, UnaryExpr(Neg, x)) => x
        _ => UnaryExpr(op, opt)
      }
    }
    BinaryExpr(op, lhs, rhs, matching) => {
      let l = optimize_expr(lhs)
      let r = optimize_expr(rhs)
      match (l, r) {
        (NumberLiteral(a), NumberLiteral(b)) if !op.is_set() =>
          NumberLiteral(eval_scalar_binop(op, a, b))
        // Algebraic identities with scalars
        (x, NumberLiteral(0.0)) if op == Add || op == Sub => x
        (NumberLiteral(0.0), x) if op == Add => x
        (x, NumberLiteral(1.0)) if op == Mul || op == Div || op == Pow => x
        (NumberLiteral(1.0), x) if op == Mul => x
        _ => BinaryExpr(op, l, r, matching)
      }
    }
    AggregateExpr(op, inner, param, grouping) => {
      let opt_inner = optimize_expr(inner)
      let opt_param = match param {
        Some(p) => Some(optimize_expr(p))
        None => None
      }
      AggregateExpr(op, opt_inner, opt_param, grouping)
    }
    CallExpr(name, args) => {
      let opt_args : Array[Expr] = []
      for i = 0; i < args.length(); i = i + 1 {
        opt_args.push(optimize_expr(args[i]))
      }
      CallExpr(name, opt_args)
    }
  }
}
