# SELECT, WHERE, GROUP BY, JOIN

Phase 4 · Week 14: SQL and collection

## Concept

JOIN combines rows by a condition, WHERE filters rows and GROUP BY establishes the aggregation level. HAVING filters aggregates.

## Worked example

For regional revenue, join orders to customers by customer ID, exclude cancelled orders and sum amount by region.

~~~python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE sales(region TEXT, amount INT)")
db.executemany("INSERT INTO sales VALUES(?,?)", [("W",4), ("W",6)])
print(db.execute("SELECT region, SUM(amount) FROM sales GROUP BY region").fetchall())
db.close()
~~~

## Try it

Compare an inner and left join when one customer record is missing.

## Check your reasoning

An inner join discards unmatched orders. A left join keeps them with null customer fields. Filtering customer fields in WHERE can unintentionally remove those rows again.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Data formats: CSV, JSON, Excel, Parquet](../p4-3/README.md) · [Next — Subqueries, CTEs, window functions](../p4-5/README.md)
