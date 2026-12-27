# Answer 8 questions using SQL and Pandas

Phase 4 · Project: City data analysis report

## Concept

Two implementations expose subtle semantic differences. SQL COUNT(column) ignores nulls while Pandas size counts rows and count skips missing values.

### Reconcile two analytical implementations

Choose one business definition and implement it independently. For a cancellation rate, decide whether retries count as new requests and how unknown status is handled.

1. Create a hand-checked fixture containing one completed, one cancelled and one missing status.
2. Counting all requests gives 1/3. Restricting to known status gives 1/2. Neither calculation explains the other until you state the denominator.
3. Make SQL and pandas agree on the small fixture before comparing large results. Align group order and types.

> [!WARNING]
> Grouping by a missing region may retain a NULL bucket in SQL but drop it by default in pandas. Compare row counts before comparing averages.

## Worked example

Compare hourly trips, weekday mix, busiest regions, median duration, cancellation rate, missingness, repeat riders and seasonal peaks when fields permit.

## Try it

Reconcile all eight results under identical filters and document ties and rounding.

## Check your reasoning

Check NULL grouping behavior, duplicate join keys and aggregation grain before blaming rounding. Pandas groupby normally omits missing keys unless dropna=False is supplied.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Clean it with a repeatable script](../p4-13/README.md) · [Next — Publish a notebook with charts and conclusions](../p4-15/README.md)
