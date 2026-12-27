# Clean it with a repeatable script

Phase 4 · Project: City data analysis report

## Concept

A cleaning pipeline should preserve raw inputs and deterministically produce a versioned output. Validate types, nullability and keys after each stage.

### Design a cleaning contract

Write rules that can fail loudly when the source changes. A useful contract names required columns, accepted ranges, key uniqueness and how to handle bad records.

1. Keep the raw snapshot intact. Parse dates and normalize units before testing numerical limits.
2. Assign a reason to each rejected row. For overlapping issues define one primary reason so row counts reconcile.
3. Save cleaned rows in stable order and generate a quality report containing counts and sample rejected IDs.

> [!WARNING]
> Time-dependent defaults such as today’s date change results on rerun. Pass the reporting date as an explicit parameter.

## Worked example

Parse timestamps into a consistent timezone before grouping. Quarantine invalid timestamps with reasons instead of silently dropping them.

## Try it

Run twice from the same snapshot and compare sorted output and rejection counts.

## Check your reasoning

Make rejection reasons mutually interpretable and reconcile raw rows to retained and rejected rows. Freeze locale, time zone and ordering before comparing two executions.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Pick a public dataset with 100k+ rows](../p4-12/README.md) · [Next — Answer 8 questions using SQL and Pandas](../p4-14/README.md)
