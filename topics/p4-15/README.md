# Publish a notebook with charts and conclusions

Phase 4 · Project: City data analysis report

## Concept

A reproducible notebook connects each claim to a visible calculation and explains what the design cannot establish.

### Make a notebook auditable

A reader should be able to trace a headline number back to specific rows and filters. Separate the source-loading stage from visual presentation.

1. Start with a manifest and show the original row count. Print exclusions after each transformation.
2. Place each chart near the query that produced its table. State one observation and one plausible alternative explanation.
3. Restart and run sequentially, then check that the saved outputs still correspond to the same snapshot.

> [!WARNING]
> Clear private values and local paths from stored cell outputs before sharing a notebook. Removing a code cell alone may leave earlier output elsewhere.

## Worked example

Place a chart of weekday demand beside its query, coverage dates and a warning about holidays.

## Try it

Run from a fresh kernel and verify that each chart still supports the written conclusion.

## Check your reasoning

A chart should name its population, time window and unit. If it compares observational groups, report plausible confounders rather than claiming the intervention caused the difference.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Answer 8 questions using SQL and Pandas](../p4-14/README.md) · [Next — I can clean an unfamiliar dataset and defend each decision](../p4-16/README.md)
