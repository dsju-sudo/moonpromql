# `moonpromql` — Pure-MoonBit PromQL Engine, Static Linter & Alerting Rule Tester

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**`moonpromql`** is a zero-dependency, pure-MoonBit implementation of the **Prometheus Query Language (PromQL)** frontend, in-memory TSDB evaluator, static anti-pattern linter, and offline `for:` alerting rule simulator (`promtool test rules` semantics). Compiles seamlessly to **WebAssembly, Native, and JavaScript**.

## Why `moonpromql`?

The MoonBit cloud-native ecosystem already offers metric exposition (`moonp8s`) and OpenTelemetry support, yet lacked a native **PromQL parser, query engine, linter, and alerting test runner**. `moonpromql` closes that gap with idiomatic MoonBit algebraic data types (ADTs), exhaustive pattern matching, and zero external runtime dependencies.

## Features

| Module | File | Capabilities |
|---|---|---|
| **AST & Formatter** | `ast.mbt` | Full PromQL AST (`Expr`, `BinOp`, `AggOp`, `VectorMatching`, `LabelMatcher`) + canonical pretty-printer |
| **Lexer** | `lexer.mbt` | Compound durations (`1h30m15s`, `500ms`), hex/scientific floats, `Inf`/`NaN`, comments, raw/escaped strings |
| **Pratt Parser** | `parser.mbt` | Exact PromQL operator precedence (right-associative `^`), vector matching (`on`/`ignoring`/`group_left`/`group_right`/`bool`), pre/post `by`/`without`, range vectors `[5m]`, subqueries `[30m:1m]`, `offset` & `@` |
| **RE2 Regex Engine** | `regex.mbt` | Pure-MoonBit full-string anchored regex matcher (`=~`, `!~`) + capture group replacement (`$1`, `$2`) for `label_replace` |
| **In-Memory TSDB** | `tsdb.mbt` | Canonical sorted `Labels`, series selector index, and Prometheus `promqltest` shorthand loader (`0+10x5`, `_`, `100-5x4`) |
| **Query Evaluator** | `eval.mbt` | Instant & Range evaluation, lookback delta, set ops (`and`/`or`/`unless`), 12 aggregations, 25+ core functions (`rate`/`irate`/`increase` with counter-reset extrapolation, `histogram_quantile`, `*_over_time`, `label_replace`, `label_join`, `absent`, `clamp`, `sort`, math) |
| **Linter & Alert Engine** | `linter.mbt` | 6 production static lint checks (`COUNTER_WITHOUT_RATE`, `HISTOGRAM_MISSING_LE`, `SHORT_RATE_WINDOW`, `UNBOUNDED_REGEX`, etc.) + Prometheus `Inactive -> Pending -> Firing` alerting state machine |

## Quick Start

```bash
# Run full test suite (Lexer, Parser, Regex, Evaluator, Linter, Alert State Machine)
moon test

# Run interactive CLI showcase
moon run cmd/main

# Format & inspect package interface
moon info && moon fmt
```

## Specification Reference & Attribution

PromQL language grammar, evaluation semantics (`rate`/`increase` boundary extrapolation & counter reset detection, `histogram_quantile` bucket interpolation, vector matching), and declarative test-series shorthand are implemented cleanly from scratch in MoonBit following the open-source [Prometheus PromQL Specification](https://prometheus.io/docs/prometheus/latest/querying/basics/) (Apache-2.0).
