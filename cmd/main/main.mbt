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

    // 3. Alerting Rule State-Machine Simulation (for: 2m)
    let rules : Array[@promql.AlertRule] = [
      {
        name: "HighErrorRate",
        expr_str: "sum by (job) (rate(http_requests_total{code=\"500\"}[5m])) / sum by (job) (rate(http_requests_total[5m])) > 0.05",
        for_ms: 120000L,
        labels: [("severity", "critical")],
        annotations: [("summary", "5xx error ratio exceeded 5%")],
      },
    ]
    let timeline = @promql.eval_alert_rules(db, rules, 300000L, 600000L, 60000L)
    println("\n[Alert Simulation] HighErrorRate (for: 2m):")
    for i = 0; i < timeline.length(); i = i + 1 {
      let snap = timeline[i]
      let min = snap.ts_ms / 60000L
      println(
        "  t=" +
        min.to_string() +
        "m => pending=" +
        snap.pending.length().to_string() +
        ", firing=" +
        snap.firing.length().to_string(),
      )
    }
  } catch {
    err => println("Error: " + Show::to_string(err))
  }
}
