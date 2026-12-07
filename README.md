# `moonpromql` — Pure-MoonBit PromQL Engine, Static Linter & Offline Rule Tester

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![PromQL Target](https://img.shields.io/badge/PromQL-Prometheus%20v3.0-orange.svg)](COMPATIBILITY.md)

**`moonpromql`** is a zero-dependency, pure-MoonBit implementation of the **Prometheus v3.0 Query Language (PromQL)** frontend, in-memory TSDB evaluator, static anti-pattern linter, and offline `for:` alerting rule test runner (`promtool test rules` semantics). Compiles cleanly to **WebAssembly, Native, and JavaScript**.

## Target Specification & Compatibility Scope

- **Target Version**: **Prometheus v3.0 (`PromQL v3`)** by default (`RangeMode::PromV3LeftOpen`), enforcing consistent **left-open, right-closed `(start, end]`** boundaries across instant vector lookbacks (`VectorSelector`), range vector selectors (`MatrixSelector`), and epoch-aligned subqueries (`SubqueryExpr`).
- **Legacy v2 Option**: Explicit opt-in `RangeMode::PromV2Closed` (`[start, end]`) for migrating legacy **Prometheus v2.53 LTS** unit tests.
- **Full Compatibility Matrix**: See **[COMPATIBILITY.md](COMPATIBILITY.md)** for the complete list of supported operators, 12 aggregations, 43 functions, `promqltest` series syntax (`a+bxn`, `axn`, `0xn`, `_`, `stale`), `promtool` YAML schema, and explicitly out-of-scope features (such as Native Histograms, UTF-8 metric quoting, and full Go `text/template` pipelines).

## Architecture & Modules

| Module | File | Capabilities |
|---|---|---|
| **AST & Formatter** | `ast.mbt` | PromQL AST (`Expr`, `BinOp`, `AggOp`, `VectorMatching`, `LabelMatcher`) + canonical pretty-printer (`@ start()`, `@ end()`, `offset`) |
| **Lexer & Parser** | `lexer.mbt`, `parser.mbt` | Compound durations (`1h30m15s`, `500ms`), floats/`Inf`/`NaN`, Pratt precedence (right-associative `^`), `on`/`ignoring`/`group_left`/`group_right`/`bool`, `[5m]`, `[30m:1m]`, `offset` & `@` |
| **RE2 Regex Engine** | `regex.mbt` | Pure-MoonBit full-string anchored regex matcher (`=~`, `!~`) + capture group replacement (`$1`..`$9`) for `label_replace` |
| **In-Memory TSDB** | `tsdb.mbt` | Canonical sorted `Labels`, selector index, and `promqltest` shorthand loader (`0+10x5`, `0x4`, `_`/`_x3`, `stale`/`stalex2`) |
| **PromQL v3 Evaluator** | `eval.mbt` | Prometheus v3.0 `(start, end]` range/lookback/subquery semantics, epoch-aligned subqueries, `rate`/`irate`/`increase`/`delta` with exact `offset`/`@` boundary extrapolation & counter-reset compensation, `histogram_quantile`, `predict_linear`, `holt_winters`, UTC calendar functions, 43 functions total |
| **AST Optimizer** | `optimizer.mbt` | Algebraic constant folding, identity elimination, double-negation simplification, and structural query complexity scoring |
| **Linter & Alert Engine** | `linter.mbt` | 10+ production lint rules + Prometheus `Inactive -> Pending -> Firing` alerting state machine, `{{ $labels.<k> }}` / `{{ $value }}` templates, and `ALERTS` / `ALERTS_FOR_STATE` series materialization |
| **Recording & Rule Runner** | `recording.mbt`, `rule_runner.mbt`, `yaml_rules.mbt` | Zero-dependency `promtool test rules` YAML parser & executor decoupling `interval` (scrape step) from `evaluation_interval` (rule evaluation cadence) |
| **JSON API & Playground** | `json_api.mbt`, `web_api/`, `docs/` | Prometheus HTTP API v1 JSON serializer + compiled MoonBit JS ES Module powering an interactive zero-backend Playground |

## Unified Time-Series Example: Range Evaluation + `for: 2m` Alerting

Using **one identical 9-point dataset** (`interval: 1m`, `evaluation_interval: 1m`, `t = 0m..8m`, verified in `yaml_rules_test.mbt` and `moon run cmd/main`):

- `http_requests_total{job="checkout", code="200"}`: `1000 1095 1190 1270 1365 1445 1525 1605 1700`
- `http_requests_total{job="checkout", code="500"}`: `100  105  110  130  135  155  175  195  200`
- **Recording Rule**: `job:http_err_ratio:rate2m = sum by (job) (rate(http_requests_total{code="500"}[2m])) / sum by (job) (rate(http_requests_total[2m]))`
- **Alert Rule**: `CheckoutHighErrorRatio` (`expr: job:http_err_ratio:rate2m > 0.10`, `for: 2m`)

| Tick `t` | Prom v3.0 `(t - 2m, t]` Samples | `eval_range` (`job:http_err_ratio:rate2m`) | `CheckoutHighErrorRatio` (`for: 2m`) |
|---|---|---|---|
| `0m` | `{0m}` *(1 sample < 2)* | *No Data* | `Inactive` |
| `1m` | `{0m, 1m}` | `0.05` | `Inactive` |
| `2m` | `{1m, 2m}` | `0.05` | `Inactive` |
| `3m` | `{2m, 3m}` *(1m spike: +20/100)* | **`0.20`** | **`Pending`** (`active_since = 3m`) |
| `4m` | **`{3m, 4m}`** *(`2m` excluded by left-open `(2m, 4m]`!)* | **`0.05`** | **`Inactive`** *(spike cleared; `active_since` reset)* |
| `5m` | `{4m, 5m}` *(sustained outage starts)* | **`0.20`** | **`Pending`** (`active_since = 5m`, elapsed `0m < 2m`) |
| `6m` | `{5m, 6m}` | **`0.20`** | **`Pending`** (`active_since = 5m`, elapsed `1m < 2m`) |
| `7m` | `{6m, 7m}` | **`0.20`** | **`FIRING`** (`active_since = 5m`, elapsed `2m >= 2m`) |
| `8m` | `{7m, 8m}` *(recovered: +5/100)* | `0.05` | `Inactive` |

## Quick Start

```bash
# Run all 35 conformance & unit test suites
moon test

# Run CLI showcase (prints the unified range + alert table above)
moon run cmd/main

# Rebuild browser playground JS module
moon build --target js --release
cp _build/js/release/build/web_api/web_api.js docs/moonpromql_engine.js

# Update generated package interfaces & format code
moon info && moon fmt
```

## License & Attribution

Clean-room pure-MoonBit implementation following the open-source [Prometheus v3.0 PromQL Specification](https://prometheus.io/docs/prometheus/3.0/querying/basics/) under [Apache-2.0](LICENSE).
