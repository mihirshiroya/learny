# Pandas: select, group, merge, reshape

Phase 4 · Week 13: libraries

## Concept

Pandas combines labeled columns. Select with loc, group by a key, join lookup tables and pivot when the reporting grain changes.

## Worked example

Joining orders to customers should preserve order count when customer IDs are unique. Use validate="many_to_one" to enforce that assumption.

~~~python
import pandas as pd
orders = pd.DataFrame({"id": [1, 1, 2], "amount": [4, 6, 2]})
users = pd.DataFrame({"id": [1, 2], "region": ["W", "E"]})
df = orders.merge(users, on="id", validate="many_to_one")
assert df.groupby("region").amount.sum()["W"] == 10
~~~

## Try it

Duplicate one lookup key and explain the inflated revenue from an unchecked merge.

## Check your reasoning

A repeated customer key can match the same order multiple times. many_to_one rejects that lookup. Decide whether duplicate rows represent history before discarding any of them.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — NumPy arrays, broadcasting, vectorization](../p4-1/README.md) · [Next — Data formats: CSV, JSON, Excel, Parquet](../p4-3/README.md)
