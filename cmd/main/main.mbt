///|
/// moonpromql CLI Demo:
/// Demonstrates PromQL parsing, formatting, static linting,
/// in-memory TSDB evaluation, histogram_quantile, and alerting rule simulation.
fn main {
  println("============================================================")
  println("  moonpromql — Pure-MoonBit PromQL Engine & Alert Tester")
  println("============================================================")

  // 1. Parse + Pretty-Print + Static Lint
  let queries = [
    "sum by (job) (rate(http_requests_total{status=~\"5..\"}[5m])) / sum by (job) (rate(http_requests_total[5m]))",
    "http_requests_total{env=~\".*\"}", "histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[30s])))",
  ]
  for i = 0; i < queries.length(); i = i + 1 {
    let q = queries[i]
    println("\n[Query #" + (i + 1).to_string() + "] " + q)
    try {
      let ast = @promql.parse(q)
      println("  Formatted : " + @promql.format_expr(ast))
      let findings = @promql.lint_expr(ast)
      if findings.length() == 0 {
        println("  Lint      : OK (0 issues)")
      } else {
        for j = 0; j < findings.length(); j = j + 1 {
          let f = findings[j]
          println("  Lint [" + f.code + "]: " + f.message)
        }
      }
    } catch {
      err => println("  ParseError: " + Show::to_string(err))
    }
  }

  // 2. Load Prometheus-style series and evaluate queries
  let db = @promql.Tsdb::new()
  try {
    db.load_prom_series(
      60000L, "http_requests_total{job=\"api\",code=\"200\"} 0+100x10",
    )
    db.load_prom_series(
      60000L, "http_requests_total{job=\"api\",code=\"500\"} 0+10x10",
    )
    db.load_prom_series(
      60000L, "http_request_duration_seconds_bucket{job=\"api\",le=\"0.1\"} 0+50x10",
    )
    db.load_prom_series(
      60000L, "http_request_duration_seconds_bucket{job=\"api\",le=\"0.5\"} 0+90x10",
    )
    db.load_prom_series(
      60000L, "http_request_duration_seconds_bucket{job=\"api\",le=\"1.0\"} 0+98x10",
    )
    db.load_prom_series(
      60000L, "http_request_duration_seconds_bucket{job=\"api\",le=\"+Inf\"} 0+100x10",
    )

    let err_ratio = @promql.query_instant(
      db, "sum by (job) (rate(http_requests_total{code=\"500\"}[5m])) / sum by (job) (rate(http_requests_total[5m]))",
      600000L,
    )
    println("\n[Eval] API 5xx Error Ratio at t=10m:")
    match err_ratio {
      @promql.Vector(vs) =>
        for i = 0; i < vs.length(); i = i + 1 {
          println(
            "  " +
            vs[i].labels.to_prom_string() +
            " => " +
            vs[i].value.to_string(),
          )
        }
      _ => ()
    }

    let p95 = @promql.query_instant(
      db, "histogram_quantile(0.95, sum by (le, job) (rate(http_request_duration_seconds_bucket[5m])))",
      600000L,
    )
    println("\n[Eval] API p95 Latency (seconds) at t=10m:")
    match p95 {
      @promql.Vector(vs) =>
        for i = 0; i < vs.length(); i = i + 1 {
          println(
            "  " +
            vs[i].labels.to_prom_string() +
            " => " +
            vs[i].value.to_string(),
          )
        }
      _ => ()
    }

    // 3. Unified Time-Series Walkthrough: Range Evaluation + `for: 2m` Alerting (Prometheus v3.0)
    let udb = @promql.Tsdb::new()
    udb.load_prom_series(
      60000L, "http_requests_total{job=\"checkout\",code=\"200\"} 1000 1095 1190 1270 1365 1445 1525 1605 1700",
    )
    udb.load_prom_series(
      60000L, "http_requests_total{job=\"checkout\",code=\"500\"} 100 105 110 130 135 155 175 195 200",
    )
    let rec : Array[@promql.RecordingRule] = [
      {
        record: "job:http_err_ratio:rate2m",
        expr_str: "sum by (job) (rate(http_requests_total{code=\"500\"}[2m])) / sum by (job) (rate(http_requests_total[2m]))",
        labels: [],
      },
    ]
    let _ = @promql.eval_recording_rules(
      udb, "checkout_slo", rec, 0L, 480000L, 60000L,
    )
    let range_mat = @promql.eval_range(
      udb,
      @promql.parse("job:http_err_ratio:rate2m"),
      0L,
      480000L,
      60000L,
    )
    let rules : Array[@promql.AlertRule] = [
      {
        name: "CheckoutHighErrorRatio",
        expr_str: "job:http_err_ratio:rate2m > 0.10",
        for_ms: 120000L,
        labels: [("severity", "critical")],
        annotations: [
          ("summary", "5xx error ratio exceeded 10% on {{ $labels.job }}"),
        ],
      },
    ]
    let timeline = @promql.eval_alert_rules(udb, rules, 0L, 480000L, 60000L)
    println(
      "\n[Unified Dataset] Prometheus v3.0 Range Eval (rate[2m]) + Alert (for: 2m):",
    )
    for i = 0; i < timeline.length(); i = i + 1 {
      let snap = timeline[i]
      let min = snap.ts_ms / 60000L
      let mut ratio_str = "no-data"
      if range_mat.length() > 0 {
        for k = 0; k < range_mat[0].samples.length(); k = k + 1 {
          if range_mat[0].samples[k].ts_ms == snap.ts_ms {
            ratio_str = range_mat[0].samples[k].value.to_string()
          }
        }
      }
      let state_str = if snap.firing.length() > 0 {
        "FIRING  (active_since=" +
        (snap.firing[0].active_since_ms / 60000L).to_string() +
        "m)"
      } else if snap.pending.length() > 0 {
        "PENDING (active_since=" +
        (snap.pending[0].active_since_ms / 60000L).to_string() +
        "m)"
      } else {
        "INACTIVE"
      }
      println(
        "  t=" +
        min.to_string() +
        "m | ratio2m=" +
        ratio_str +
        " | alert=" +
        state_str,
      )
    }
  } catch {
    err => println("Error: " + Show::to_string(err))
  }
}
