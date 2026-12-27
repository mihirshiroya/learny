# Exploratory data analysis

Phase 4 · Week 15: cleaning and EDA

## Concept

Exploration builds a model of the dataset before fitting a predictor. Confirm row grain, ranges, unique keys, sampling periods and relevant groups.

### Investigate a sudden increase

A jump in a dashboard can be caused by customers, collection logic or the arrival of a new region. Change one grouping at a time to separate those effects.

1. Calculate daily row counts, unique transaction IDs and covered locations side by side.
2. If raw rows double but unique IDs stay flat, inspect repeated event types. If both grow, restrict to locations present throughout.
3. Compare rates per active location and annotate changes to the source system before explaining the trend.

> [!WARNING]
> Finding a plausible story during exploration is the start of a hypothesis. Check it against later observations or a separate sample.

## Worked example

A sudden doubling of daily orders might reflect a tracking migration. Compare distinct order IDs with raw row count.

## Try it

Write one hypothesis and find a second variable that could explain the same pattern.

## Check your reasoning

A stable unique-ID count with rising raw counts suggests duplicated events. A change in both could reflect genuine demand or wider capture. Check source coverage and timestamps next.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Matplotlib and Seaborn](../p4-9/README.md) · [Next — Data leakage and bias awareness](../p4-11/README.md)
