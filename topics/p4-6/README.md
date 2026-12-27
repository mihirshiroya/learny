# Data from APIs and basic web scraping (follow site terms)

Phase 4 · Week 14: SQL and collection

## Concept

Prefer a documented data API with stable pagination. Check usage terms, permitted fields and rate limits before collecting public pages.

### Design a resumable collector

An API may return only part of the dataset on each request. A reliable collector records which page it has processed and which record IDs it already holds.

1. Use a local example where page one contains IDs 1,2 and page two contains 2,3. Expect three unique records.
2. Validate the schema and save each batch before advancing the stored cursor. Replaying a batch must preserve the same logical rows.
3. For permitted HTML sources, parse saved fixtures and test missing elements before scheduling downloads.

> [!WARNING]
> A successful HTTP status can still contain a partial or invalid payload. Compare field counts and expected record ranges.

## Worked example

Save each page cursor and retrieval time. Deduplicate by source ID because a moving dataset can return records twice.

## Try it

Use a local fixture to test a missing field and repeated page. Stop when the cursor repeats.

## Check your reasoning

Track visited cursors and use a hard page limit. A repeated cursor is a collection anomaly. Keep previously validated rows and report partial coverage explicitly.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Subqueries, CTEs, window functions](../p4-5/README.md) · [Next — SQL vs NoSQL basics](../p4-7/README.md)
