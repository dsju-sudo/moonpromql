# `moonpromql` — Pure-MoonBit PromQL Engine, Static Linter & Offline Rule Tester

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![PromQL Target](https://img.shields.io/badge/PromQL-Prometheus%20v3.0-orange.svg)](COMPATIBILITY.md)

**`moonpromql`** is a zero-dependency, pure-MoonBit implementation of the **Prometheus v3.0 Query Language (PromQL)** frontend, in-memory TSDB evaluator, static anti-pattern linter, and offline `for:` alerting rule test runner (`promtool test rules` semantics). Compiles cleanly to **WebAssembly, Native, and JavaScript**.

See **[COMPATIBILITY.md](COMPATIBILITY.md)** for the target **Prometheus v3.0** range-sampling specification, the complete supported vs. out-of-scope compatibility matrix, and the unified time-series walkthrough demonstrating both `eval_range` and `for:` alerting state transitions.
