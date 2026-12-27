# Data from APIs and basic web scraping (follow site terms)

Phase 4 · Week 14: SQL and collection

## Concept

Prefer a documented data API with stable pagination. Check usage terms, permitted fields and rate limits before collecting public pages.

## Worked example

Save each page cursor and retrieval time. Deduplicate by source ID because a moving dataset can return records twice.

## Try it

Use a local fixture to test a missing field and repeated page. Stop when the cursor repeats.

## Check your reasoning

Track visited cursors and use a hard page limit. A repeated cursor is a collection anomaly. Keep previously validated rows and report partial coverage explicitly.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Subqueries, CTEs, window functions](../p4-5/README.md) · [Next — SQL vs NoSQL basics](../p4-7/README.md)
