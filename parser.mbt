///|
/// PromQL Recursive-Descent & Pratt Precedence Parser.
/// Supports full PromQL grammar: selectors, range vectors, subqueries,
/// offset/@ modifiers, unary/binary ops with vector matching, aggregations
/// (with pre/post by/without), and arbitrary function calls.

///|
priv struct Parser {
  tokens : Array[Token]
  mut pos : Int32
}

///|
fn Parser::peek(self : Parser) -> Token {
  if self.pos < self.tokens.length() {
    self.tokens[self.pos]
  } else {
    { kind: Eof, pos: 0, }
  }
}

///|
fn Parser::peek_at(self : Parser, delta : Int32) -> Token {
  let idx = self.pos + delta
  if idx < self.tokens.length() {
    self.tokens[idx]
  } else {
    { kind: Eof, pos: 0, }
  }
}

///|
fn Parser::advance(self : Parser) -> Token {
  let tok = self.peek()
  if self.pos < self.tokens.length() {
    self.pos = self.pos + 1
  }
  tok
}

///|
fn Parser::expect(
  self : Parser,
  expected : TokenKind,
  msg : String,
) -> Unit raise ParseError {
  let tok = self.peek()
  if tok.kind == expected {
    let _ = self.advance()
  } else {
    raise ParseError(tok.pos, msg)
  }
}

///|
fn Parser::peek_ident_lower(self : Parser) -> String? {
  match self.peek().kind {
    Ident(s) => Some(to_lower_ascii(s))
    _ => None
  }
}

///|
fn parse_agg_op(lower : String) -> AggOp? {
  match lower {
    "sum" => Some(Sum)
    "min" => Some(Min)
    "max" => Some(Max)
    "avg" => Some(Avg)
    "count" => Some(Count)
    "stddev" => Some(Stddev)
    "stdvar" => Some(Stdvar)
    "topk" => Some(Topk)
    "bottomk" => Some(Bottomk)
    "quantile" => Some(Quantile)
    "count_values" => Some(CountValues)
    "group" => Some(Group)
    _ => None
  }
}

///|
fn agg_takes_param(op : AggOp) -> Bool {
  match op {
    Topk | Bottomk | Quantile | CountValues => true
    _ => false
  }
}

///|
fn Parser::peek_binop(self : Parser) -> (BinOp, Int32, Bool)? {
  // Returns (op, precedence, right_assoc)
  match self.peek().kind {
    Pow => Some((Pow, 6, true))
    Mul => Some((Mul, 5, false))
    Div => Some((Div, 5, false))
    Mod => Some((Mod, 5, false))
    Add => Some((Add, 4, false))
    Sub => Some((Sub, 4, false))
    Eql => Some((Eq, 3, false))
    Neq => Some((Neq, 3, false))
    Lt => Some((Lt, 3, false))
    Lte => Some((Lte, 3, false))
    Gt => Some((Gt, 3, false))
    Gte => Some((Gte, 3, false))
    Ident(s) =>
      match to_lower_ascii(s) {
        "and" => Some((And, 2, false))
        "unless" => Some((Unless, 2, false))
        "or" => Some((Or, 1, false))
        _ => None
      }
    _ => None
  }
}

///|
fn Parser::parse_label_list(self : Parser) -> Array[String] raise ParseError {
  self.expect(LParen, "expected '(' for label list")
  let labels : Array[String] = []
  if self.peek().kind != RParen {
    while true {
      match self.peek().kind {
        Ident(s) => {
          let _ = self.advance()
          labels.push(s)
        }
        _ => raise ParseError(self.peek().pos, "expected label name")
      }
      if self.peek().kind == Comma {
        let _ = self.advance()
        if self.peek().kind == RParen {
          break
        }
      } else {
        break
      }
    }
  }
  self.expect(RParen, "expected ')' after label list")
  labels
}

///|
fn Parser::parse_grouping(self : Parser) -> Grouping raise ParseError {
  match self.peek_ident_lower() {
    Some("by") => {
      let _ = self.advance()
      By(self.parse_label_list())
    }
    Some("without") => {
      let _ = self.advance()
      Without(self.parse_label_list())
    }
    _ => NoGroup
  }
}

///|
fn Parser::parse_matchers(
  self : Parser,
) -> Array[LabelMatcher] raise ParseError {
  self.expect(LBrace, "expected '{'")
  let matchers : Array[LabelMatcher] = []
  if self.peek().kind != RBrace {
    while true {
      let name = match self.peek().kind {
        Ident(s) => {
          let _ = self.advance()
          s
        }
        _ => raise ParseError(self.peek().pos, "expected label name in matcher")
      }
      let op : MatchOp = match self.peek().kind {
        Assign => {
          let _ = self.advance()
          Eq
        }
        Neq => {
          let _ = self.advance()
          Neq
        }
        EqlRegex => {
          let _ = self.advance()
          Re
        }
        NeqRegex => {
          let _ = self.advance()
          Nre
        }
        _ =>
          raise ParseError(
            self.peek().pos,
            "expected matcher operator (=, !=, =~, !~)",
          )
      }
      let value = match self.peek().kind {
        Str(s) => {
          let _ = self.advance()
          s
        }
        _ =>
          raise ParseError(self.peek().pos, "expected string value in matcher")
      }
      matchers.push({ name, op, value, })
      if self.peek().kind == Comma {
        let _ = self.advance()
        if self.peek().kind == RBrace {
          break
        }
      } else {
        break
      }
    }
  }
  self.expect(RBrace, "expected '}' to close label matchers")
  matchers
}

///|
fn Parser::parse_modifiers(self : Parser) -> (Int64, Int64?) raise ParseError {
  let mut offset_ms = 0L
  let mut at_ms : Int64? = None
  while true {
    if self.peek().kind == At {
      let _ = self.advance()
      let sign = if self.peek().kind == Sub {
        let _ = self.advance()
        -1.0
      } else if self.peek().kind == Add {
        let _ = self.advance()
        1.0
      } else {
        1.0
      }
      match self.peek().kind {
        Number(n) => {
          let _ = self.advance()
          at_ms = Some((sign * n * 1000.0).to_int64())
        }
        Ident(s) if to_lower_ascii(s) == "start" => {
          let _ = self.advance()
          self.expect(LParen, "expected '(' after @ start")
          self.expect(RParen, "expected ')' after @ start")
          at_ms = Some(at_start_sentinel)
        }
        Ident(s) if to_lower_ascii(s) == "end" => {
          let _ = self.advance()
          self.expect(LParen, "expected '(' after @ end")
          self.expect(RParen, "expected ')' after @ end")
          at_ms = Some(at_end_sentinel)
        }
        _ => raise ParseError(self.peek().pos, "expected timestamp after '@'")
      }
    } else if self.peek_ident_lower() == Some("offset") {
      let _ = self.advance()
      let neg = if self.peek().kind == Sub {
        let _ = self.advance()
        true
      } else {
        false
      }
      match self.peek().kind {
        Duration(d) => {
          let _ = self.advance()
          offset_ms = if neg { -d } else { d }
        }
        _ =>
          raise ParseError(self.peek().pos, "expected duration after 'offset'")
      }
    } else {
      break
    }
  }
  (offset_ms, at_ms)
}

///|
fn Parser::parse_vector_matching(
  self : Parser,
  op : BinOp,
) -> VectorMatching raise ParseError {
  let mut return_bool = false
  let mut on = false
  let mut matching_labels : Array[String] = []
  let mut card : Card = if op.is_set() { ManyToMany } else { OneToOne }
  let mut include_labels : Array[String] = []

  if op.is_comparison() && self.peek_ident_lower() == Some("bool") {
    let _ = self.advance()
    return_bool = true
  }

  match self.peek_ident_lower() {
    Some("on") => {
      let _ = self.advance()
      on = true
      matching_labels = self.parse_label_list()
    }
    Some("ignoring") => {
      let _ = self.advance()
      on = false
      matching_labels = self.parse_label_list()
    }
    _ => ()
  }

  match self.peek_ident_lower() {
    Some("group_left") => {
      let _ = self.advance()
      card = ManyToOne
      if self.peek().kind == LParen {
        include_labels = self.parse_label_list()
      }
    }
    Some("group_right") => {
      let _ = self.advance()
      card = OneToMany
      if self.peek().kind == LParen {
        include_labels = self.parse_label_list()
      }
    }
    _ => ()
  }

  { card, on, matching_labels, include_labels, return_bool, }
}

///|
fn Parser::parse_expr(self : Parser, min_prec : Int32) -> Expr raise ParseError {
  let mut lhs = self.parse_unary()
  while true {
    match self.peek_binop() {
      Some((op, prec, right_assoc)) if prec >= min_prec => {
        let _ = self.advance()
        let matching = self.parse_vector_matching(op)
        let next_min = if right_assoc { prec } else { prec + 1 }
        let rhs = self.parse_expr(next_min)
        lhs = BinaryExpr(op, lhs, rhs, matching)
      }
      _ => break
    }
  }
  lhs
}

///|
fn Parser::parse_unary(self : Parser) -> Expr raise ParseError {
  match self.peek().kind {
    Add => {
      let _ = self.advance()
      UnaryExpr(Pos, self.parse_unary())
    }
    Sub => {
      let _ = self.advance()
      UnaryExpr(Neg, self.parse_unary())
    }
    _ => self.parse_postfix()
  }
}

///|
fn Parser::parse_postfix(self : Parser) -> Expr raise ParseError {
  let mut expr = self.parse_primary()
  // Handle matrix selector [5m] or subquery [30m:1m] plus trailing modifiers
  while true {
    if self.peek().kind == LBracket {
      let _ = self.advance()
      let range_ms = match self.peek().kind {
        Duration(d) => {
          let _ = self.advance()
          d
        }
        _ =>
          raise ParseError(
            self.peek().pos,
            "expected range duration inside '[...]'",
          )
      }
      if self.peek().kind == Colon {
        let _ = self.advance()
        let step_ms = match self.peek().kind {
          Duration(s) => {
            let _ = self.advance()
            s
          }
          _ => 0L
        }
        self.expect(RBracket, "expected ']' to close subquery")
        let (offset_ms, at_ms) = self.parse_modifiers()
        expr = SubqueryExpr(expr, range_ms, step_ms, offset_ms, at_ms)
      } else {
        self.expect(RBracket, "expected ']' to close range selector")
        let (offset_ms, at_ms) = self.parse_modifiers()
        match expr {
          VectorSelector(metric, matchers, orig_off, orig_at) => {
            let final_off = if offset_ms != 0L { offset_ms } else { orig_off }
            let final_at = match at_ms {
              Some(_) => at_ms
              None => orig_at
            }
            expr = MatrixSelector(
              metric, matchers, range_ms, final_off, final_at,
            )
          }
          _ =>
            raise ParseError(
              self.peek().pos,
              "range selector '[duration]' can only follow a vector selector",
            )
        }
      }
    } else if self.peek().kind == At ||
      self.peek_ident_lower() == Some("offset") {
      let (offset_ms, at_ms) = self.parse_modifiers()
      match expr {
        VectorSelector(metric, matchers, orig_off, orig_at) => {
          let final_off = if offset_ms != 0L { offset_ms } else { orig_off }
          let final_at = match at_ms {
            Some(_) => at_ms
            None => orig_at
          }
          expr = VectorSelector(metric, matchers, final_off, final_at)
        }
        MatrixSelector(metric, matchers, r, orig_off, orig_at) => {
          let final_off = if offset_ms != 0L { offset_ms } else { orig_off }
          let final_at = match at_ms {
            Some(_) => at_ms
            None => orig_at
          }
          expr = MatrixSelector(metric, matchers, r, final_off, final_at)
        }
        SubqueryExpr(inner, r, s, orig_off, orig_at) => {
          let final_off = if offset_ms != 0L { offset_ms } else { orig_off }
          let final_at = match at_ms {
            Some(_) => at_ms
            None => orig_at
          }
          expr = SubqueryExpr(inner, r, s, final_off, final_at)
        }
        _ => break
      }
    } else {
      break
    }
  }
  expr
}

///|
fn Parser::parse_primary(self : Parser) -> Expr raise ParseError {
  let tok = self.peek()
  match tok.kind {
    Number(v) => {
      let _ = self.advance()
      NumberLiteral(v)
    }
    Str(s) => {
      let _ = self.advance()
      StringLiteral(s)
    }
    LParen => {
      let _ = self.advance()
      let inner = self.parse_expr(1)
      self.expect(RParen, "expected ')'")
      ParenExpr(inner)
    }
    LBrace => {
      let matchers = self.parse_matchers()
      VectorSelector("", matchers, 0L, None)
    }
    Ident(name) => {
      let lower = to_lower_ascii(name)
      // Check if aggregation operator (followed by '(', 'by', or 'without')
      match parse_agg_op(lower) {
        Some(agg_op) => {
          let next_kind = self.peek_at(1).kind
          let is_agg = match next_kind {
            LParen => true
            Ident(s) => {
              let l2 = to_lower_ascii(s)
              l2 == "by" || l2 == "without"
            }
            _ => false
          }
          if is_agg {
            let _ = self.advance()
            let pre_group = self.parse_grouping()
            self.expect(LParen, "expected '(' after aggregation operator")
            let mut param : Expr? = None
            let inner = if agg_takes_param(agg_op) {
              let p = self.parse_expr(1)
              self.expect(Comma, "expected ',' after aggregation parameter")
              param = Some(p)
              self.parse_expr(1)
            } else {
              self.parse_expr(1)
            }
            self.expect(RParen, "expected ')' to close aggregation")
            let post_group = if pre_group == NoGroup {
              self.parse_grouping()
            } else {
              pre_group
            }
            return AggregateExpr(agg_op, inner, param, post_group)
          }
        }
        None => ()
      }

      // Check if function call: ident(...)
      if self.peek_at(1).kind == LParen {
        let _ = self.advance()
        let _ = self.advance() // '('
        let args : Array[Expr] = []
        if self.peek().kind != RParen {
          while true {
            args.push(self.parse_expr(1))
            if self.peek().kind == Comma {
              let _ = self.advance()
            } else {
              break
            }
          }
        }
        self.expect(RParen, "expected ')' after function arguments")
        return CallExpr(lower, args)
      }

      // Otherwise VectorSelector: metric{...}
      let _ = self.advance()
      let matchers = if self.peek().kind == LBrace {
        self.parse_matchers()
      } else {
        []
      }
      VectorSelector(name, matchers, 0L, None)
    }
    _ => raise ParseError(tok.pos, "unexpected token in expression")
  }
}

///|
/// Parse a PromQL expression string into a strongly-typed AST.
pub fn parse(input : String) -> Expr raise ParseError {
  let tokens = tokenize(input)
  let parser : Parser = { tokens, pos: 0, }
  let expr = parser.parse_expr(1)
  if parser.peek().kind != Eof {
    raise ParseError(parser.peek().pos, "unexpected trailing token")
  }
  expr
}
