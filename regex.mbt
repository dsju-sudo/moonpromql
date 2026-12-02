///|
/// Pure-MoonBit RE2-compatible full-string regex engine for PromQL =~ and !~
/// label matchers and label_replace().

///|
priv enum CharClassItem {
  Single(Char)
  Range(Char, Char)
  Digit
  Word
  Space
}

///|
priv enum ReNode {
  Empty
  AnyChar
  Literal(Char)
  CharClass(Bool, Array[CharClassItem]) // (negated, items)
  Seq(Array[ReNode])
  Alt(Array[ReNode])
  Repeat(ReNode, Int32, Int32?) // min, max (None = unbounded)
  Group(Int32, ReNode)
}

///|
priv struct ReParser {
  chars : Array[Char]
  mut pos : Int32
  mut group_count : Int32
}

///|
fn ReParser::peek(self : ReParser) -> Char? {
  if self.pos < self.chars.length() {
    Some(self.chars[self.pos])
  } else {
    None
  }
}

///|
fn ReParser::next(self : ReParser) -> Char? {
  if self.pos < self.chars.length() {
    let c = self.chars[self.pos]
    self.pos = self.pos + 1
    Some(c)
  } else {
    None
  }
}

///|
fn ReParser::parse_alt(self : ReParser) -> ReNode {
  let branches : Array[ReNode] = [self.parse_seq()]
  while self.peek() == Some('|') {
    let _ = self.next()
    branches.push(self.parse_seq())
  }
  if branches.length() == 1 {
    branches[0]
  } else {
    Alt(branches)
  }
}

///|
fn ReParser::parse_seq(self : ReParser) -> ReNode {
  let nodes : Array[ReNode] = []
  while true {
    match self.peek() {
      None | Some('|') | Some(')') => break
      _ => nodes.push(self.parse_quantified())
    }
  }
  if nodes.length() == 0 {
    Empty
  } else if nodes.length() == 1 {
    nodes[0]
  } else {
    Seq(nodes)
  }
}

///|
fn ReParser::parse_quantified(self : ReParser) -> ReNode {
  let atom = self.parse_atom()
  match self.peek() {
    Some('*') => {
      let _ = self.next()
      if self.peek() == Some('?') {
        let _ = self.next()
      }
      Repeat(atom, 0, None)
    }
    Some('+') => {
      let _ = self.next()
      if self.peek() == Some('?') {
        let _ = self.next()
      }
      Repeat(atom, 1, None)
    }
    Some('?') => {
      let _ = self.next()
      Repeat(atom, 0, Some(1))
    }
    Some('{') => {
      let saved = self.pos
      let _ = self.next()
      match self.parse_braced_quantifier() {
        Some((lo, hi)) => Repeat(atom, lo, hi)
        None => {
          self.pos = saved
          atom
        }
      }
    }
    _ => atom
  }
}

///|
fn ReParser::parse_uint(self : ReParser) -> Int32? {
  let mut v = 0
  let mut has = false
  while true {
    match self.peek() {
      Some(c) if c >= '0' && c <= '9' => {
        v = v * 10 + (c.to_int() - '0'.to_int())
        let _ = self.next()
        has = true
      }
      _ => break
    }
  }
  if has {
    Some(v)
  } else {
    None
  }
}

///|
fn ReParser::parse_braced_quantifier(self : ReParser) -> (Int32, Int32?)? {
  let lo = match self.parse_uint() {
    Some(n) => n
    None => return None
  }
  match self.peek() {
    Some('}') => {
      let _ = self.next()
      Some((lo, Some(lo)))
    }
    Some(',') => {
      let _ = self.next()
      if self.peek() == Some('}') {
        let _ = self.next()
        Some((lo, None))
      } else {
        match self.parse_uint() {
          Some(hi) if self.peek() == Some('}') => {
            let _ = self.next()
            Some((lo, Some(hi)))
          }
          _ => None
        }
      }
    }
    _ => None
  }
}

///|
fn ReParser::parse_class(self : ReParser) -> ReNode {
  let _ = self.next() // '['
  let negated = if self.peek() == Some('^') {
    let _ = self.next()
    true
  } else {
    false
  }
  let items : Array[CharClassItem] = []
  while true {
    match self.next() {
      None | Some(']') => break
      Some('\\') =>
        match self.next() {
          Some('d') => items.push(Digit)
          Some('w') => items.push(Word)
          Some('s') => items.push(Space)
          Some(c) => items.push(Single(c))
          None => break
        }
      Some(c) =>
        if self.peek() == Some('-') {
          let saved = self.pos
          let _ = self.next()
          match self.peek() {
            Some(']') | None => {
              self.pos = saved
              items.push(Single(c))
            }
            Some(end_c) => {
              let _ = self.next()
              items.push(Range(c, end_c))
            }
          }
        } else {
          items.push(Single(c))
        }
    }
  }
  CharClass(negated, items)
}

///|
fn ReParser::parse_atom(self : ReParser) -> ReNode {
  match self.peek() {
    Some('(') => {
      let _ = self.next()
      // Support non-capturing (?:...)
      let non_cap = if self.pos + 1 < self.chars.length() &&
        self.chars[self.pos] == '?' &&
        self.chars[self.pos + 1] == ':' {
        self.pos = self.pos + 2
        true
      } else {
        false
      }
      let gid = if non_cap {
        -1
      } else {
        self.group_count = self.group_count + 1
        self.group_count
      }
      let inner = self.parse_alt()
      if self.peek() == Some(')') {
        let _ = self.next()
      }
      if non_cap {
        inner
      } else {
        Group(gid, inner)
      }
    }
    Some('[') => self.parse_class()
    Some('.') => {
      let _ = self.next()
      AnyChar
    }
    Some('^') | Some('$') => {
      // Prometheus =~ is already full-string anchored; treat anchors as empty
      let _ = self.next()
      Empty
    }
    Some('\\') => {
      let _ = self.next()
      match self.next() {
        Some('d') => CharClass(false, [Digit])
        Some('D') => CharClass(true, [Digit])
        Some('w') => CharClass(false, [Word])
        Some('W') => CharClass(true, [Word])
        Some('s') => CharClass(false, [Space])
        Some('S') => CharClass(true, [Space])
        Some(c) => Literal(c)
        None => Empty
      }
    }
    Some(c) => {
      let _ = self.next()
      Literal(c)
    }
    None => Empty
  }
}

///|
fn match_char_class(
  ch : Char,
  negated : Bool,
  items : Array[CharClassItem],
) -> Bool {
  let mut matched = false
  for i = 0; i < items.length(); i = i + 1 {
    let ok = match items[i] {
      Single(c) => ch == c
      Range(a, b) => ch >= a && ch <= b
      Digit => ch >= '0' && ch <= '9'
      Word =>
        (ch >= 'a' && ch <= 'z') ||
        (ch >= 'A' && ch <= 'Z') ||
        (ch >= '0' && ch <= '9') ||
        ch == '_'
      Space => ch == ' ' || ch == '\t' || ch == '\n' || ch == '\r'
    }
    if ok {
      matched = true
      break
    }
  }
  if negated {
    !matched
  } else {
    matched
  }
}

///|
fn match_node(
  node : ReNode,
  text : Array[Char],
  pos : Int32,
  groups : Array[(Int32, Int32)?],
  cont : (Int32) -> Bool,
) -> Bool {
  match node {
    Empty => cont(pos)
    AnyChar => pos < text.length() && cont(pos + 1)
    Literal(c) => pos < text.length() && text[pos] == c && cont(pos + 1)
    CharClass(neg, items) =>
      pos < text.length() &&
      match_char_class(text[pos], neg, items) &&
      cont(pos + 1)
    Group(gid, inner) => {
      let saved = if gid >= 0 && gid < groups.length() {
        groups[gid]
      } else {
        None
      }
      let ok = match_node(inner, text, pos, groups, fn(end_pos) {
        if gid >= 0 && gid < groups.length() {
          groups[gid] = Some((pos, end_pos))
        }
        cont(end_pos)
      })
      if !ok && gid >= 0 && gid < groups.length() {
        groups[gid] = saved
      }
      ok
    }
    Seq(nodes) => match_seq(nodes, 0, text, pos, groups, cont)
    Alt(branches) => {
      for i = 0; i < branches.length(); i = i + 1 {
        if match_node(branches[i], text, pos, groups, cont) {
          return true
        }
      }
      false
    }
    Repeat(inner, min_rep, max_rep) =>
      match_repeat(inner, min_rep, max_rep, 0, text, pos, groups, cont)
  }
}

///|
fn match_seq(
  nodes : Array[ReNode],
  idx : Int32,
  text : Array[Char],
  pos : Int32,
  groups : Array[(Int32, Int32)?],
  cont : (Int32) -> Bool,
) -> Bool {
  if idx >= nodes.length() {
    return cont(pos)
  }
  match_node(nodes[idx], text, pos, groups, fn(next_pos) {
    match_seq(nodes, idx + 1, text, next_pos, groups, cont)
  })
}

///|
fn match_repeat(
  inner : ReNode,
  min_rep : Int32,
  max_rep : Int32?,
  count : Int32,
  text : Array[Char],
  pos : Int32,
  groups : Array[(Int32, Int32)?],
  cont : (Int32) -> Bool,
) -> Bool {
  let can_more = match max_rep {
    Some(m) => count < m
    None => true
  }
  if can_more {
    let greedy = match_node(inner, text, pos, groups, fn(next_pos) {
      // Prevent infinite loop on empty matches
      if next_pos == pos && count >= min_rep {
        return false
      }
      match_repeat(
        inner,
        min_rep,
        max_rep,
        count + 1,
        text,
        next_pos,
        groups,
        cont,
      )
    })
    if greedy {
      return true
    }
  }
  if count >= min_rep {
    return cont(pos)
  }
  false
}

///|
/// Prometheus-style full-string regex match (anchored ^...$).
pub fn regex_full_match(pattern : String, text : String) -> Bool {
  let parser : ReParser = { chars: pattern.to_array(), pos: 0, group_count: 0, }
  let ast = parser.parse_alt()
  let chars = text.to_array()
  let groups : Array[(Int32, Int32)?] = Array::make(
    parser.group_count + 1,
    None,
  )
  match_node(ast, chars, 0, groups, fn(end_pos) { end_pos == chars.length() })
}

///|
/// Prometheus label_replace regex capture & replacement ($1, $2, ...).
pub fn regex_replace_full(
  pattern : String,
  text : String,
  replacement : String,
) -> String? {
  let parser : ReParser = { chars: pattern.to_array(), pos: 0, group_count: 0, }
  let ast = parser.parse_alt()
  let chars = text.to_array()
  let groups : Array[(Int32, Int32)?] = Array::make(
    parser.group_count + 1,
    None,
  )
  let ok = match_node(ast, chars, 0, groups, fn(end_pos) {
    end_pos == chars.length()
  })
  if !ok {
    return None
  }
  let rep = replacement.to_array()
  let buf = StringBuilder()
  let mut i = 0
  while i < rep.length() {
    if rep[i] == '$' && i + 1 < rep.length() && is_digit(rep[i + 1]) {
      let mut gid = 0
      i = i + 1
      while i < rep.length() && is_digit(rep[i]) {
        gid = gid * 10 + (rep[i].to_int() - '0'.to_int())
        i = i + 1
      }
      if gid == 0 {
        buf.write_string(text)
      } else if gid < groups.length() {
        match groups[gid] {
          Some((s, e)) => buf.write_string(String::from_array(chars[s:e]))
          None => ()
        }
      }
    } else {
      buf.write_char(rep[i])
      i = i + 1
    }
  }
  Some(buf.to_string())
}
