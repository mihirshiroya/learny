# Missing values, duplicates, outliers

Phase 4 · Week 15: cleaning and EDA

## Concept

Missingness can encode a collection process. Define identity before removing duplicates and investigate extremes before discarding them.

## Worked example

A missing fare may mean a cancelled trip. Replacing it with zero changes the average of completed trips.

~~~python
import pandas as pd
x = pd.Series([4, None, 6])
assert x.mean() == 5
print(x.isna().sum(), x.fillna(0).mean())
~~~

## Try it

Report row counts before and after each rule and compare median fares with and without the extreme tail.

## Check your reasoning

Ignoring the missing fare in [4, missing, 6] gives 5. Zero filling gives about 3.33. Choose the denominator according to whether you are measuring completed trips or all requests.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — SQL vs NoSQL basics](../p4-7/README.md) · [Next — Matplotlib and Seaborn](../p4-9/README.md)
