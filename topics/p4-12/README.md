# Pick a public dataset with 100k+ rows

Phase 4 · Project: City data analysis report

## Concept

Choose data whose license permits the intended use and whose documentation explains collection. Large row counts alone do not guarantee representative coverage.

### Estimate whether a dataset can answer a question

One hundred thousand rows from a single location may give less useful coverage than fewer rows from many sites. Define the scope of a conclusion before counting records.

1. Check license terms, documentation, time range, key uniqueness and availability of the fields needed for each planned question.
2. Read a sample and estimate memory use before loading the full dataset. Project only relevant columns for an initial scan.
3. Record exact row counts by month and region in a manifest. Identify gaps and seasonal periods you cannot compare fairly.

> [!WARNING]
> A large file can consist of repeated events for relatively few people. Count independent entities as well as rows.

## Worked example

A city trip dataset can support demand analysis if it includes pickup time, region and a stable record key.

## Try it

Record the source, license, retrieval date, checksum and verified row count above 100000.

## Check your reasoning

A source URL can point to changing data. Include the retrieval time and file digest together with the license, row count and column definitions so later work can identify the snapshot.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Data leakage and bias awareness](../p4-11/README.md) · [Next — Clean it with a repeatable script](../p4-13/README.md)
