# SQL vs NoSQL basics

Phase 4 · Week 14: SQL and collection

## Concept

Relational schemas enforce keys and support joins. Document stores keep nested aggregates together and may duplicate fields to serve a read pattern.

### Choose boundaries for an order record

A product description can change after checkout. A historical receipt must preserve the price that was actually paid, while the catalog shows today’s price.

1. In SQL store an order and its line items with foreign keys and a price-at-purchase column.
2. In a document store embed that same purchase snapshot inside the order document for a one-read receipt.
3. Compare the cost of reporting revenue for one product across all orders. A separate line-item index can make the analytical query easier.

> [!WARNING]
> Embedding data is a modeling choice. It does not automatically provide the consistency or transaction guarantees your application requires.

## Worked example

An order can embed historical item prices while inventory stays in a separate table. Updating current price should leave purchase history intact.

## Try it

Design a query for all purchases of a product in both layouts and compare indexes.

## Check your reasoning

An index on product ID plus date supports relational filtering. Embedded items may need an array-aware index. Duplicated snapshots simplify reads while increasing storage and update complexity.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Data from APIs and basic web scraping (follow site terms)](../p4-6/README.md) · [Next — Missing values, duplicates, outliers](../p4-8/README.md)
