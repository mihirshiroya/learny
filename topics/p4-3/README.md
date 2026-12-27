# Data formats: CSV, JSON, Excel, Parquet

Phase 4 · Week 13: libraries

## Concept

CSV is portable but lacks typed columns. JSON supports nested records. Excel carries sheet structure and Parquet stores typed columns for analytical scans.

## Worked example

A postal code like 00123 loses meaning if inferred as an integer. Declare it as text before writing Parquet.

~~~python
import pandas as pd
from io import StringIO
df = pd.read_csv(StringIO("zip\n00123\n"), dtype={"zip": "string"})
assert df.loc[0, "zip"] == "00123"
~~~

## Try it

Round-trip a date, a null and a leading-zero identifier through two formats and compare schemas.

## Check your reasoning

Use a declared schema, inspect dtypes after loading and compare values after normalizing date representations. Parquet can preserve typed nulls, while a CSV reader requires explicit interpretation.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Pandas: select, group, merge, reshape](../p4-2/README.md) · [Next — SELECT, WHERE, GROUP BY, JOIN](../p4-4/README.md)
