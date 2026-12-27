# Answer 8 questions using SQL and Pandas

Phase 4 · Project: City data analysis report

## Concept

Two implementations expose subtle semantic differences. SQL COUNT(column) ignores nulls while Pandas size counts rows and count skips missing values.

## Worked example

Compare hourly trips, weekday mix, busiest regions, median duration, cancellation rate, missingness, repeat riders and seasonal peaks when fields permit.

## Try it

Reconcile all eight results under identical filters and document ties and rounding.

## Check your reasoning

Check NULL grouping behavior, duplicate join keys and aggregation grain before blaming rounding. Pandas groupby normally omits missing keys unless dropna=False is supplied.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Clean it with a repeatable script](../p4-13/README.md) · [Next — Publish a notebook with charts and conclusions](../p4-15/README.md)
