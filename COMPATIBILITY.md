# `moonpromql` — Target Prometheus / PromQL Specification & Compatibility Matrix

## 1. Target Specification Version

- **Primary Target Version**: **Prometheus v3.0 (`PromQL v3` Specification)** — enabled by default (`RangeMode::PromV3LeftOpen`).
- **Optional Legacy Mode**: **Prometheus v2.53 LTS (`PromQL v2`)** — available via explicit opt-in `range_mode = RangeMode::PromV2Closed` on `eval_instant`, `eval_range`, `query_instant`, `eval_recording_rules`, `eval_alert_rules`, `run_rule_test_spec`, and `run_promtool_yaml`.

### Core Range-Sampling & Evaluation Laws (Prometheus v3.0 Default)

| Mechanism | Prometheus v3.0 (`PromV3LeftOpen`, Default) | Legacy Prometheus v2.53 (`PromV2Closed`, Opt-in) |
|---|---|---|
| **Instant Vector Lookback (`VectorSelector`)** | Left-open, right-closed `(t_ref - lookback, t_ref]` (default `lookback = 5m`), where `t_ref = resolve_at(@) - offset`. Preserves raw scrape timestamp `pt.ts_ms` for `timestamp()`. | Closed `[t_ref - lookback, t_ref]`. |
| **Staleness Marker (`stale` / `stalexN`)** | If the latest event in the lookback window is an explicit `stale` marker, the series immediately becomes stale (returns empty, enabling `absent()` without waiting 5m). Excluded from range vectors. | Same staleness marker semantics. |
| **Range Vector Selector (`MatrixSelector` `[d]`)** | **Left-open, right-closed `(t_end - d, t_end]`**, where `t_end = resolve_at(@) - offset`. On `1m`-aligned scrapes, `[2m]` at `t=4m` selects `{3m, 4m}` (exact 2 samples, never 3). | Closed `[t_end - d, t_end]` (on `1m`-aligned scrapes, `[2m]` at `t=4m` selects `{2m, 3m, 4m}` = 3 samples). |
| **Subquery (`SubqueryExpr` `[r:s]`)** | Steps aligned to **Unix-epoch multiples of `step`** (`t % step == 0`) strictly inside `(t_end - r, t_end]`. When `s` is omitted (`[r:]`), `step` defaults to `evaluation_interval` (default `1m`). | Epoch-aligned `t % step == 0` inside closed `[t_end - r, t_end]`. |
| **Range Query (`eval_range`)** | Evaluates instant queries at `t = start, start + step, ..., <= end`. `@ start()` and `@ end()` resolve to the outer range query's `start` and `end`. | Same stepping; inner selectors use `PromV2Closed`. |
| **`rate` / `increase` / `delta` Extrapolation** | Upstream `promql/functions.go` `extrapolatedRate` (`1.1 * avg_interval` boundary threshold, monotonic counter-reset correction, counter zero-cutoff) anchored to exact `(t_end - d, t_end]` (respecting `offset` and `@`). | Same `extrapolatedRate` formula over samples in `[t_end - d, t_end]`. |
| **Rule & Alert Test Runner (`promtool test rules`)** | Decouples `interval` (scrape spacing for `input_series`; inherits `evaluation_interval` if omitted) from `evaluation_interval` (rule & `for:` alert tick cadence). Materializes recording rules plus `ALERTS` / `ALERTS_FOR_STATE`. | Same runner semantics with `PromV2Closed` range selection. |

---

## 2. Unified Time-Series Walkthrough: Range Evaluation + `for:` Alerting

Below, **one identical time-series dataset** (`checkout` HTTP counters sampled at `interval: 1m` from `t = 0m` to `t = 8m`, with `evaluation_interval: 1m`) is used to trace both **range evaluation (`eval_range` / `rate(...[2m])`)** and **`for: 2m` alerting state transitions** (`yaml_rules_test.mbt`).

### 2.1 Input Series & Rules

```yaml
evaluation_interval: 1m
groups:
  - name: checkout_slo
    rules:
      - record: job:http_err_ratio:rate2m
        expr: sum by (job) (rate(http_requests_total{code="500"}[2m])) / sum by (job) (rate(http_requests_total[2m]))
      - alert: CheckoutHighErrorRatio
        expr: job:http_err_ratio:rate2m > 0.10
        for: 2m
        labels:
          severity: critical
        annotations:
          summary: "Error ratio > 10% on {{ $labels.job }}"

tests:
  - interval: 1m
    input_series:
      - series: 'http_requests_total{job="checkout", code="200"}'
        values: '1000 1095 1190 1270 1365 1445 1525 1605 1700'
      - series: 'http_requests_total{job="checkout", code="500"}'
        values: '100 105 110 130 135 155 175 195 200'
```

*(Total requests `code="200" + code="500"` increase by exactly `+100/min` at every minute; `code="500"` has a 1-minute spike `+20` at `2m->3m`, recovers to `+5` at `3m->4m`, then sustains `+20/min` across `4m->7m` before recovering at `7m->8m`.)*

### 2.2 Step-by-Step Range Evaluation & `for: 2m` Alert State Table (`t = 0m..8m`)

| Eval Tick `t` | Raw `(code="200", code="500")` | Prom v3.0 Window `(t - 2m, t]` & Picked Timestamps | `rate(500[2m])` (`/s`) | `job:http_err_ratio:rate2m` (`eval_range`) | `expr > 0.10` | Alert State (`for: 2m`) & `active_since` |
|---|---|---|---|---|---|---|
| **`0m`** (`0s`) | `(1000, 100)` | `(-2m, 0m]` -> `{0m}` *(1 sample < 2)* | *No Data* | *No Data* | `false` | **`Inactive`** |
| **`1m`** (`60s`) | `(1095, 105)` | `(-1m, 1m]` -> `{0m, 1m}` | `0.083333` | **`0.05`** (`5%`) | `false` | **`Inactive`** |
| **`2m`** (`120s`) | `(1190, 110)` | `(0m, 2m]` -> `{1m, 2m}` | `0.083333` | **`0.05`** (`5%`) | `false` | **`Inactive`** |
| **`3m`** (`180s`) | `(1270, 130)` | `(1m, 3m]` -> `{2m, 3m}` | `0.333333` | **`0.20`** (`20%`) | **`true`** | **`Pending`** (`active_since = 3m`, `0m < 2m`) |
| **`4m`** (`240s`) | `(1365, 135)` | `(2m, 4m]` -> **`{3m, 4m}`** *(excludes `2m`!)* | `0.083333` | **`0.05`** (`5%`) | **`false`** | **`Inactive`** *(transient spike cleared; `active_since` reset!)* |
| **`5m`** (`300s`) | `(1445, 155)` | `(3m, 5m]` -> `{4m, 5m}` | `0.333333` | **`0.20`** (`20%`) | **`true`** | **`Pending`** (`active_since = 5m`, `0m < 2m`) |
| **`6m`** (`360s`) | `(1525, 175)` | `(4m, 6m]` -> `{5m, 6m}` | `0.333333` | **`0.20`** (`20%`) | **`true`** | **`Pending`** (`active_since = 5m`, `1m < 2m`) |
| **`7m`** (`420s`) | `(1605, 195)` | `(5m, 7m]` -> `{6m, 7m}` | `0.333333` | **`0.20`** (`20%`) | **`true`** | **`FIRING`** (`active_since = 5m`, `7m - 5m = 2m >= 2m`) |
| **`8m`** (`480s`) | `(1700, 200)` | `(6m, 8m]` -> `{7m, 8m}` | `0.083333` | **`0.05`** (`5%`) | `false` | **`Inactive`** *(recovered immediately)* |

> **Why Range-Sampling Semantics Directly Governs Alert Accuracy on Ordinary Inputs**:
> Look at **`t = 4m`** above: under Prometheus v3.0 left-open `(2m, 4m]`, only `{3m: 130, 4m: 135}` are sampled (`5% <= 10%`), so the 1-minute blip at `3m` properly resets `CheckoutHighErrorRatio` to `Inactive`, and the subsequent sustained outage starting at `5m` fires accurately at **`t = 7m`**. Under legacy closed `[2m, 4m]`, `t = 2m (110)` leaks into the `4m` window (`(135 - 110) / 200 = 12.5% > 10%`), preventing the reset at `4m` and causing the alert to **falsely fire 2 minutes early at `t = 5m`**.

---

## 3. Complete Feature Compatibility Matrix

### 3.1 Fully Supported Scope (v0.1 — Final Hackathon Target Scope)

| Category | Supported Features |
|---|---|
| **Lexical & Grammar** | Classic metric/label identifiers `[a-zA-Z_:][a-zA-Z0-9_:]*`, compound durations (`500ms`, `1h30m15s`, `2d`), floats/scientific/hex/`Inf`/`NaN`, `#` comments, `'...'` / `"..."` / `` `...` `` strings, `offset` (positive & negative), `@ <unix_sec>`, `@ start()`, `@ end()`. |
| **Selectors & Subqueries** | Instant vector selectors (`=`, `!=`, `=~`, `!~` full-string anchored RE2), range vector selectors `[d]`, subqueries `[r:s]` and `[r:]` with epoch-multiple step alignment. |
| **Operators & Matching** | Unary `+`/`-`; binary `+`, `-`, `*`, `/`, `%`, `^` (right-associative); comparisons `==`, `!=`, `<`, `<=`, `>`, `>=` with optional `bool`; logical set ops `and`, `or`, `unless`; `on(...)`, `ignoring(...)`, `group_left(...)`, `group_right(...)`, duplicate-match error detection. |
| **Aggregations (12)** | `sum`, `min`, `max`, `avg`, `count`, `stddev`, `stdvar`, `group`, `topk`, `bottomk`, `quantile`, `count_values` (both prefix and suffix `by (...)` / `without (...)`). |
| **Functions (43)** | **Rate/Delta**: `rate`, `irate`, `increase`, `delta`, `idelta`, `deriv`, `changes`, `resets`, `predict_linear`, `holt_winters`, `double_exponential_smoothing`. **Over-Time**: `avg_over_time`, `min_over_time`, `max_over_time`, `sum_over_time`, `count_over_time`, `last_over_time`, `present_over_time`, `absent_over_time`, `stddev_over_time`, `stdvar_over_time`, `quantile_over_time`. **Histograms & Labels**: `histogram_quantile` (classic `_bucket` float histograms), `label_replace` (`$1`..`$9` captures), `label_join`. **Existence/Conversion/Sort**: `absent`, `vector`, `scalar`, `timestamp`, `time`, `sort`, `sort_desc`, `clamp`, `clamp_min`, `clamp_max`. **Math & Calendar (UTC)**: `abs`, `ceil`, `floor`, `round`, `sqrt`, `exp`, `ln`, `log2`, `log10`, `sgn`, `pi`, `sin`, `cos`, `tan`, `deg`, `rad`, `year`, `month`, `day_of_month`, `day_of_week`, `days_in_month`, `hour`, `minute`. |
| **TSDB & `promqltest` Loader** | `a+bxn`, `a-bxn`, `axn` (`n+1` samples, including `0xn`), `_` / `_xn` (missing scrapes), `stale` / `stalexn` (explicit staleness markers), IEEE `NaN` / `±Inf`. |
| **Offline Rule & YAML Runner** | Chained `record:` rules, `alert:` rules with `for:` (`Inactive -> Pending -> Firing`), `ALERTS` & `ALERTS_FOR_STATE` synthetic series materialization, `{{ $labels.<k> }}` and `{{ $value }}` template expansion, decoupled `interval` vs `evaluation_interval`, multi-group `tests:`, canonical order-independent `exp_samples`, multi-instance `exp_alerts` (`exp_labels` + `exp_annotations`), off-grid `eval_time` lookup. |
| **Static Linter & Tooling** | 10+ static lint rules, AST constant-folding optimizer, query complexity analyzer, Prometheus HTTP API v1 JSON serializer (`scalar`/`string`/`vector`/`matrix`), Native/Wasm/JS targets. |

### 3.2 Explicitly Out-of-Scope Features

To keep `moonpromql` a deterministic, zero-dependency pure-MoonBit offline engine and CI rule validator, the following Prometheus features are **intentionally out of scope**:

1. **Prometheus v3 Native (Exponential) Histograms**: Only classic float bucket histograms (`_bucket{le="..."}` with `histogram_quantile`) are supported; native histogram chunks and native-histogram-only functions (`histogram_count`, `histogram_sum`, `histogram_avg`, `histogram_fraction`, `histogram_stdvar`) are not implemented.
2. **UTF-8 Quoted Metric & Label Identifiers**: Prometheus v3 UTF-8 quoting syntax (`{"http.server.requests", "service.name"="api"}`) is out of scope; standard ASCII PromQL identifiers `[a-zA-Z_:][a-zA-Z0-9_:]*` are supported.
3. **Feature-Flagged Experimental PromQL Extensions**: `--enable-feature=promql-experimental-functions` (`mad_over_time`, `sort_by_label`, `info`, anchored/smoothed `rate`, `limitk`, `limit_ratio`) and inverse/hyperbolic trig (`asin`, `acos`, `atan`, `atan2`, `sinh`, `cosh`, `tanh`, `asinh`, `acosh`, `atanh`).
4. **Full Go `text/template` Runtime & `keep_firing_for`**: Rule labels and annotations support `{{ $labels.<name> }}` and `{{ $value }}` interpolation, not arbitrary Go template pipelines (`printf`, `humanize`, `reReplaceAll`) or `keep_firing_for`.
5. **Network Scrape / Disk WAL / Remote Storage**: `moonpromql` is an in-memory PromQL & offline `promtool test rules` validation library, not a networked scraper or persistent TSDB daemon.
