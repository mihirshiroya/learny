# Subqueries, CTEs, window functions

Phase 4 · Week 14: SQL and collection

## Concept

A CTE names an intermediate result. Window functions use neighboring rows without collapsing the original rows like grouped aggregation.

### Choose one event per customer

To display the latest purchase including its description, a maximum timestamp alone is insufficient. Rank each customer’s events and retain the corresponding full row.

1. Partition by user ID so ranking restarts at one for each customer.
2. Order by timestamp descending and use the event ID as a deterministic tie breaker. The latest record receives rank one.
3. Use a common table expression so the outer WHERE can select the computed rank. The sample returns times 5 and 4 for users 1 and 2.

> [!WARNING]
> ROW_NUMBER assigns distinct ranks to ties. RANK can preserve equal first places when the business rule requires all tied events.

## Worked example

ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY ts DESC, id DESC) ranks the latest event first with deterministic tie breaking.

~~~python
import sqlite3
db = sqlite3.connect(":memory:")
print(db.execute("""
WITH events(uid, ts) AS (VALUES (1,2),(1,5),(2,4)),
ranked AS (
 SELECT *, ROW_NUMBER() OVER(PARTITION BY uid ORDER BY ts DESC) AS rn
 FROM events
)
SELECT uid, ts FROM ranked WHERE rn=1
""").fetchall())
db.close()
~~~

~~~output
[(1, 5), (2, 4)]
~~~

## Try it

Filter rank one in an outer query and compare with a maximum timestamp join when timestamps tie.

## Check your reasoning

A maximum timestamp join can return multiple tied rows. ROW_NUMBER with a unique secondary sort gives exactly one winner per user. State the tie policy in the specification.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — SELECT, WHERE, GROUP BY, JOIN](../p4-4/README.md) · [Next — Data from APIs and basic web scraping (follow site terms)](../p4-6/README.md)
