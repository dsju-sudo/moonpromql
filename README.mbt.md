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
| **Query Evaluator** | `eval.mbt` | Instant & Range evaluation, lookback delta, set ops (`and`/`or`/`unless`), 12 aggregations, 45+ core functions (`rate`/`irate`/`increase` with counter-reset extrapolation, `predict_linear`, `holt_winters`/`double_exponential_smoothing`, `histogram_quantile`, `quantile_over_time`, `stddev_over_time`, UTC calendar functions `year`/`month`/`day_of_month`/`day_of_week`/`days_in_month`/`hour`/`minute`, `timestamp`, `label_replace`, `label_join`, `absent`, `clamp`, `sort`, trig & math) |
| **AST Optimizer** | `optimizer.mbt` | Algebraic constant folding, identity elimination, double-negation simplification, matcher canonicalization, and structural query complexity metrics |
| **Linter & Alert Engine** | `linter.mbt` | 10+ production static lint rules (`COUNTER_WITHOUT_RATE`, `HISTOGRAM_MISSING_LE`, `SHORT_RATE_WINDOW`, `EMPTY_SELECTOR`, `DUPLICATE_MATCHER`, `WIDE_SUBQUERY_RANGE`, `FLOAT_EXACT_EQUALITY`, etc.) + Prometheus `Inactive -> Pending -> Firing` alerting state machine |
| **Recording Rules** | `recording.mbt` | Ordered recording rule group evaluation materializing derived metrics back into TSDB for downstream chained rules & alerts |
| **Offline Rule Runner** | `rule_runner.mbt` | Declarative `promtool test rules`-style runner executing `input_series`, recording rules, expression assertions, and alert firing checks |
| **Pure-MoonBit YAML Parser** | `yaml_rules.mbt` | Zero-dependency Prometheus `promtool test rules` YAML parser (`groups`/`rules`/`input_series`/`promql_expr_test`/`alert_rule_test`) & end-to-end assertion executor |
| **Prometheus JSON API** | `json_api.mbt` | Standard Prometheus HTTP API v1 `/api/v1/query` JSON envelope serializer (`scalar`/`string`/`vector`/`matrix`) + structured lint JSON output |
| **Browser Playground** | `web_api/` & `docs/` | Real compiled MoonBit JS ES Module (`moon build --target js --release`) powering a zero-backend interactive Playground + live SVG chart + YAML tester |

## Quick Start

```bash
# Run full test suite (32 test suites covering Lexer, Parser, Regex, Evaluator, Linter, Recording Rules, YAML Runner, Calendar & Conformance)
moon test

# Run interactive CLI showcase
moon run cmd/main

# Rebuild the compiled MoonBit browser playground bundle
moon build --target js --release
cp _build/js/release/build/web_api/web_api.js docs/moonpromql_engine.js

# Format & inspect package interface
moon info && moon fmt
```

## Specification Reference & Attribution

PromQL language grammar, evaluation semantics (`rate`/`increase` boundary extrapolation & counter reset detection, `histogram_quantile` bucket interpolation, vector matching), and declarative test-series shorthand are implemented cleanly from scratch in MoonBit following the open-source [Prometheus PromQL Specification](https://prometheus.io/docs/prometheus/latest/querying/basics/) (Apache-2.0).
