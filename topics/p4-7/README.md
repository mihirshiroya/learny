# SQL vs NoSQL basics

Phase 4 · Week 14: SQL and collection

## Concept

Relational schemas enforce keys and support joins. Document stores keep nested aggregates together and may duplicate fields to serve a read pattern.

## Worked example

An order can embed historical item prices while inventory stays in a separate table. Updating current price should leave purchase history intact.

## Try it

Design a query for all purchases of a product in both layouts and compare indexes.

## Check your reasoning

An index on product ID plus date supports relational filtering. Embedded items may need an array-aware index. Duplicated snapshots simplify reads while increasing storage and update complexity.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Data from APIs and basic web scraping (follow site terms)](../p4-6/README.md) · [Next — Missing values, duplicates, outliers](../p4-8/README.md)
