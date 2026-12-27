# Data formats: CSV, JSON, Excel, Parquet

Phase 4 · Week 13: libraries

## Concept

CSV is portable but lacks typed columns. JSON supports nested records. Excel carries sheet structure and Parquet stores typed columns for analytical scans.

### Preserve meaning across formats

A postal code is an identifier even if it consists of digits. Choosing a numeric representation erases leading zeros and may break a later lookup.

1. Write 00123 and 123 as separate values. A type-inferred integer column may collapse both into the same number.
2. Declare a string type at read time and check the lengths. Converting to string after inference cannot recover discarded information.
3. Save the typed table to Parquet and inspect its schema when loading it again.

> [!WARNING]
> Excel may display a numeric value with padded zeros while the stored value is still numeric. Review the underlying data before exporting.

## Worked example

A postal code like 00123 loses meaning if inferred as an integer. Declare it as text before writing Parquet.

~~~python
import pandas as pd
from io import StringIO
df = pd.read_csv(StringIO("zip\n00123\n"), dtype={"zip": "string"})
assert df.loc[0, "zip"] == "00123"
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Round-trip a date, a null and a leading-zero identifier through two formats and compare schemas.

## Check your reasoning

Use a declared schema, inspect dtypes after loading and compare values after normalizing date representations. Parquet can preserve typed nulls, while a CSV reader requires explicit interpretation.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Pandas: select, group, merge, reshape](../p4-2/README.md) · [Next — SELECT, WHERE, GROUP BY, JOIN](../p4-4/README.md)
