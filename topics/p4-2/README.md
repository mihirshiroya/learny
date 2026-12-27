# Pandas: select, group, merge, reshape

Phase 4 · Week 13: libraries

## Concept

Pandas combines labeled columns. Select with loc, group by a key, join lookup tables and pivot when the reporting grain changes.

### Trace a join with a pencil

Consider an orders table with customer IDs 1,1,2 and amounts 4,6,2. The customer table should assign one region per customer.

1. Map ID 1 to W and ID 2 to E. After joining, there are still three order rows.
2. Group by region. W has 4+6=10 and E has 2. The total remains 12.
3. Add another W mapping for ID 1. Each order for that customer now appears twice. Without validation the total jumps to 22.

> [!WARNING]
> A business key may require both ID and effective date. Arbitrarily dropping duplicates can assign historical orders to the wrong region.

## Worked example

| Customer | Order amount | Region |
|---:|---:|---|
| 1 | 4 | W |
| 1 | 6 | W |
| 2 | 2 | E |

Joining orders to customers should preserve order count when customer IDs are unique. Use validate="many_to_one" to enforce that assumption.

~~~python
import pandas as pd
orders = pd.DataFrame({"id": [1, 1, 2], "amount": [4, 6, 2]})
users = pd.DataFrame({"id": [1, 2], "region": ["W", "E"]})
df = orders.merge(users, on="id", validate="many_to_one")
assert df.groupby("region").amount.sum()["W"] == 10
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Duplicate one lookup key and explain the inflated revenue from an unchecked merge.

## Check your reasoning

A repeated customer key can match the same order multiple times. many_to_one rejects that lookup. Decide whether duplicate rows represent history before discarding any of them.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — NumPy arrays, broadcasting, vectorization](../p4-1/README.md) · [Next — Data formats: CSV, JSON, Excel, Parquet](../p4-3/README.md)
