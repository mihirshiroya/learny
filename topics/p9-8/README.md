# Data pipelines and orchestration

Phase 9 · Week 31: operations

## Concept

An orchestrator schedules dependent tasks, retries transient failures and records lineage. Idempotent writes make retries safe.

### Make a daily job repeatable

A pipeline writes sales features for Monday. A storage timeout occurs after half of the rows have been written.

1. Select inputs by the logical Monday partition. A retry on Tuesday should read those same records.
2. Write to a staging location, verify unique keys and totals, then atomically publish the completed partition if the store supports it.
3. Run the identical date again and compare counts and content. Trigger model training only after publication succeeds.

> [!WARNING]
> Blindly appending on retry duplicates rows. Using the current clock to select a partition can also leave the failed day incomplete.

## Worked example

Write each daily partition to a staging location, validate counts and publish once. A retry should replace that partition without duplicating rows.

~~~python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE daily(day TEXT PRIMARY KEY, total INTEGER)")
for _ in range(2):
    with db:
        db.execute("INSERT OR REPLACE INTO daily VALUES (?,?)", ("2026-01-01", 7))
assert db.execute("SELECT sum(total) FROM daily").fetchone() == (7,)
db.close()
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Simulate failure between extraction and publication and rerun the same date twice.

## Check your reasoning

A rerun must produce the same logical partition once. A unique key and transactional replacement help for a single database. Cross-system writes may also require explicit reconciliation.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Cost, latency and scaling](../p9-7/README.md) · [Next — Kubernetes concepts](../p9-9/README.md)
