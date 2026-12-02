///|
/// PromQL Lexer supporting full Prometheus syntax, compound durations,
/// scientific/hex numbers, quoted/raw strings, and case-insensitive keywords.

///|
#derive(Eq, Debug)
pub(all) enum TokenKind {
  Ident(String)
  Number(Double)
  Duration(Int64) // milliseconds
  Str(String)
  // Punctuation
  LParen
  RParen
  LBrace
  RBrace
  LBracket
  RBracket
  Comma
  Colon
  At
  // Operators
  Add
  Sub
  Mul
  Div
  Mod
  Pow
  Assign // =
  Eql // ==
  Neq // !=
  Lte // <=
  Gte // >=
  Lt // <
  Gt // >
  EqlRegex // =~
  NeqRegex // !~
  Eof
}

///|
#derive(Eq, Debug)
pub(all) struct Token {
  kind : TokenKind
  pos : Int32
}

///|
#derive(Eq, Debug)
pub(all) suberror ParseError {
  ParseError(Int32, String)
}

///|
pub impl Show for ParseError with fn output(self, logger) {
  match self {
    ParseError(pos, msg) =>
      logger.write_string(
        "ParseError at offset " + pos.to_string() + ": " + msg,
      )
  }
}

///|
fn is_ident_start(ch : Char) -> Bool {
  (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch == '_' || ch == ':'
}

///|
fn is_ident_continue(ch : Char) -> Bool {
  is_ident_start(ch) || (ch >= '0' && ch <= '9')
}

///|
fn is_digit(ch : Char) -> Bool {
  ch >= '0' && ch <= '9'
}

///|
fn is_hex_digit(ch : Char) -> Bool {
  is_digit(ch) || (ch >= 'a' && ch <= 'f') || (ch >= 'A' && ch <= 'F')
}

///|
fn to_lower_ascii(s : String) -> String {
  let buf = StringBuilder()
  for ch in s {
    if ch >= 'A' && ch <= 'Z' {
      buf.write_char((ch.to_int() + 32).unsafe_to_char())
    } else {
      buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
fn parse_duration_unit(chars : Array[Char], idx : Int32) -> (Int64, Int32)? {
  if idx >= chars.length() {
    return None
  }
  let c = chars[idx]
  if c == 'm' && idx + 1 < chars.length() && chars[idx + 1] == 's' {
    return Some((1L, 2))
  }
  match c {
    's' => Some((1000L, 1))
    'm' => Some((60000L, 1))
    'h' => Some((3600000L, 1))
    'd' => Some((86400000L, 1))
    'w' => Some((604800000L, 1))
    'y' => Some((31536000000L, 1))
    _ => None
  }
}

///|
pub fn parse_duration_str(s : String) -> Int64 raise ParseError {
  let chars = s.to_array()
  let len = chars.length()
  if len == 0 {
    raise ParseError(0, "empty duration")
  }
  let mut i = 0
  let mut neg = false
  if chars[0] == '-' {
    neg = true
    i = 1
  } else if chars[0] == '+' {
    i = 1
  }
  let mut total = 0L
  let mut matched = false
  while i < len {
    if !is_digit(chars[i]) {
      raise ParseError(i, "expected digit in duration")
    }
    let mut val = 0L
    while i < len && is_digit(chars[i]) {
      val = val * 10L + (chars[i].to_int() - '0'.to_int()).to_int64()
      i = i + 1
    }
    match parse_duration_unit(chars, i) {
      Some((mult, step)) => {
        total = total + val * mult
        i = i + step
        matched = true
      }
      None => raise ParseError(i, "invalid duration unit")
    }
  }
  if !matched {
    raise ParseError(0, "invalid duration")
  }
  if neg {
    -total
  } else {
    total
  }
}

///|
fn parse_float_str(s : String, pos : Int32) -> Double raise ParseError {
  let lower = to_lower_ascii(s)
  if lower == "inf" || lower == "+inf" {
    return 1.0 / 0.0
  }
  if lower == "-inf" {
    return -1.0 / 0.0
  }
  if lower == "nan" {
    return 0.0 / 0.0
  }
  if lower.has_prefix("0x") {
    let chars = lower.to_array()
    let mut acc : Int64 = 0L
    for i = 2; i < chars.length(); i = i + 1 {
      let c = chars[i]
      let d = if c >= '0' && c <= '9' {
        c.to_int() - '0'.to_int()
      } else {
        c.to_int() - 'a'.to_int() + 10
      }
      acc = acc * 16L + d.to_int64()
    }
    return acc.to_double()
  }
  let chars = lower.to_array()
  let len = chars.length()
  if len == 0 {
    raise ParseError(pos, "empty number literal")
  }
  let mut i = 0
  let mut neg = false
  if chars[i] == '-' {
    neg = true
    i = i + 1
  } else if chars[i] == '+' {
    i = i + 1
  }
  let mut int_part = 0.0
  let mut has_digits = false
  while i < len && is_digit(chars[i]) {
    int_part = int_part * 10.0 + (chars[i].to_int() - '0'.to_int()).to_double()
    has_digits = true
    i = i + 1
  }
  let mut frac_part = 0.0
  let mut frac_div = 1.0
  if i < len && chars[i] == '.' {
    i = i + 1
    while i < len && is_digit(chars[i]) {
      frac_part = frac_part * 10.0 +
        (chars[i].to_int() - '0'.to_int()).to_double()
      frac_div = frac_div * 10.0
      has_digits = true
      i = i + 1
    }
  }
  if !has_digits {
    raise ParseError(pos, "invalid number literal: " + s)
  }
  let mut exp_val = 0
  if i < len && chars[i] == 'e' {
    i = i + 1
    let mut exp_neg = false
    if i < len && chars[i] == '-' {
      exp_neg = true
      i = i + 1
    } else if i < len && chars[i] == '+' {
      i = i + 1
    }
    let mut has_exp = false
    while i < len && is_digit(chars[i]) {
      exp_val = exp_val * 10 + (chars[i].to_int() - '0'.to_int())
      has_exp = true
      i = i + 1
    }
    if !has_exp {
      raise ParseError(pos, "invalid exponent in number literal: " + s)
    }
    if exp_neg {
      exp_val = -exp_val
    }
  }
  if i != len {
    raise ParseError(pos, "invalid number literal: " + s)
  }
  let mut val = int_part + frac_part / frac_div
  if exp_val != 0 {
    val = val * @math.pow(10.0, exp_val.to_double())
  }
  if neg {
    -val
  } else {
    val
  }
}

///|
pub fn tokenize(input : String) -> Array[Token] raise ParseError {
  let chars = input.to_array()
  let len = chars.length()
  let tokens : Array[Token] = []
  let mut i = 0

  while i < len {
    let ch = chars[i]
    // Whitespace
    if ch == ' ' || ch == '\t' || ch == '\r' || ch == '\n' {
      i = i + 1
      continue
    }
    // Line comment
    if ch == '#' {
      while i < len && chars[i] != '\n' {
        i = i + 1
      }
      continue
    }
    let start = i
    // Strings
    if ch == '"' || ch == '\'' {
      let quote = ch
      i = i + 1
      let buf = StringBuilder()
      let mut closed = false
      while i < len {
        let c = chars[i]
        if c == '\\' {
          i = i + 1
          if i >= len {
            raise ParseError(start, "unterminated escape sequence")
          }
          match chars[i] {
            'n' => buf.write_char('\n')
            't' => buf.write_char('\t')
            'r' => buf.write_char('\r')
            '\\' => buf.write_char('\\')
            '"' => buf.write_char('"')
            '\'' => buf.write_char('\'')
            other => {
              buf.write_char('\\')
              buf.write_char(other)
            }
          }
          i = i + 1
        } else if c == quote {
          i = i + 1
          closed = true
          break
        } else {
          buf.write_char(c)
          i = i + 1
        }
      }
      if !closed {
        raise ParseError(start, "unterminated string literal")
      }
      tokens.push({ kind: Str(buf.to_string()), pos: start, })
      continue
    }
    if ch == '`' {
      i = i + 1
      let buf = StringBuilder()
      let mut closed = false
      while i < len {
        if chars[i] == '`' {
          i = i + 1
          closed = true
          break
        }
        buf.write_char(chars[i])
        i = i + 1
      }
      if !closed {
        raise ParseError(start, "unterminated raw string literal")
      }
      tokens.push({ kind: Str(buf.to_string()), pos: start, })
      continue
    }

    // Numbers or Durations
    if is_digit(ch) || (ch == '.' && i + 1 < len && is_digit(chars[i + 1])) {
      // Check hex
      if ch == '0' &&
        i + 1 < len &&
        (chars[i + 1] == 'x' || chars[i + 1] == 'X') {
        i = i + 2
        while i < len && is_hex_digit(chars[i]) {
          i = i + 1
        }
        let lex = String::from_array(chars[start:i])
        tokens.push({ kind: Number(parse_float_str(lex, start)), pos: start, })
        continue
      }
      // Scan integer part first to see if it's a Prometheus duration (e.g., 5m, 1h30m, 500ms)
      let mut j = i
      while j < len && is_digit(chars[j]) {
        j = j + 1
      }
      if j > i && j < len && parse_duration_unit(chars, j) is Some(_) {
        let mut total_ms = 0L
        let mut k = i
        while k < len && is_digit(chars[k]) {
          let mut v = 0L
          while k < len && is_digit(chars[k]) {
            v = v * 10L + (chars[k].to_int() - '0'.to_int()).to_int64()
            k = k + 1
          }
          match parse_duration_unit(chars, k) {
            Some((mult, step)) => {
              total_ms = total_ms + v * mult
              k = k + step
            }
            None => raise ParseError(k, "invalid compound duration")
          }
        }
        // Make sure duration isn't immediately followed by ident char (':' is valid for subquery [3m:1m])
        if k < len && is_ident_continue(chars[k]) && chars[k] != ':' {
          raise ParseError(k, "unexpected character after duration")
        }
        tokens.push({ kind: Duration(total_ms), pos: start, })
        i = k
        continue
      }

      // Otherwise parse float/int with optional exponent
      while i < len && is_digit(chars[i]) {
        i = i + 1
      }
      if i < len && chars[i] == '.' {
        i = i + 1
        while i < len && is_digit(chars[i]) {
          i = i + 1
        }
      }
      if i < len && (chars[i] == 'e' || chars[i] == 'E') {
        i = i + 1
        if i < len && (chars[i] == '+' || chars[i] == '-') {
          i = i + 1
        }
        while i < len && is_digit(chars[i]) {
          i = i + 1
        }
      }
      let lex = String::from_array(chars[start:i])
      tokens.push({ kind: Number(parse_float_str(lex, start)), pos: start, })
      continue
    }

    // Identifiers & Inf/NaN (standalone ':' or ':1m' in subqueries stays Colon)
    if is_ident_start(ch) &&
      !(ch == ':' &&
      !(i + 1 < len &&
      (
        (chars[i + 1] >= 'a' && chars[i + 1] <= 'z') ||
        (chars[i + 1] >= 'A' && chars[i + 1] <= 'Z') ||
        chars[i + 1] == '_'
      ))) {
      i = i + 1
      while i < len && is_ident_continue(chars[i]) {
        i = i + 1
      }
      let lex = String::from_array(chars[start:i])
      let lower = to_lower_ascii(lex)
      if lower == "inf" {
        tokens.push({ kind: Number(1.0 / 0.0), pos: start, })
      } else if lower == "nan" {
        tokens.push({ kind: Number(0.0 / 0.0), pos: start, })
      } else {
        tokens.push({ kind: Ident(lex), pos: start, })
      }
      continue
    }

    // Two-character operators
    if i + 1 < len {
      let next = chars[i + 1]
      if ch == '=' && next == '=' {
        tokens.push({ kind: Eql, pos: start, })
        i = i + 2
        continue
      }
      if ch == '!' && next == '=' {
        tokens.push({ kind: Neq, pos: start, })
        i = i + 2
        continue
      }
      if ch == '=' && next == '~' {
        tokens.push({ kind: EqlRegex, pos: start, })
        i = i + 2
        continue
      }
      if ch == '!' && next == '~' {
        tokens.push({ kind: NeqRegex, pos: start, })
        i = i + 2
        continue
      }
      if ch == '<' && next == '=' {
        tokens.push({ kind: Lte, pos: start, })
        i = i + 2
        continue
      }
      if ch == '>' && next == '=' {
        tokens.push({ kind: Gte, pos: start, })
        i = i + 2
        continue
      }
    }

    // Single-character punctuation & operators
    let kind : TokenKind = match ch {
      '(' => LParen
      ')' => RParen
      '{' => LBrace
      '}' => RBrace
      '[' => LBracket
      ']' => RBracket
      ',' => Comma
      ':' => Colon
      '@' => At
      '+' => Add
      '-' => Sub
      '*' => Mul
      '/' => Div
      '%' => Mod
      '^' => Pow
      '=' => Assign
      '<' => Lt
      '>' => Gt
      _ => raise ParseError(start, "unexpected character: " + ch.to_string())
    }
    tokens.push({ kind, pos: start, })
    i = i + 1
  }

  tokens.push({ kind: Eof, pos: len, })
  tokens
}
