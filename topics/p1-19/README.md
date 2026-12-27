# Monthly summary report

Phase 1 · Project: Expense tracker CLI

## Concept

Group by calendar year and month together. Store cents as integers to avoid cumulative binary rounding.

## Worked example

January 2025 and January 2026 require different keys. An ISO date prefix of seven characters distinguishes them after validation.

~~~python
from collections import Counter
from datetime import date
totals = Counter()
for day, cents in [("2025-01-10", 300), ("2026-01-10", 400)]:
    totals[date.fromisoformat(day).strftime("%Y-%m")] += cents
assert sum(totals.values()) == 700
print(totals)
~~~

## Try it

Reconcile the sum of all monthly totals to the sum of all records.

## Check your reasoning

January 2025 and January 2026 belong to separate buckets. Their sum must match the original cents total. Validate dates before slicing strings, especially when formats vary.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Save to CSV or JSON with input validation](../p1-18/README.md) · [Next — At least 15 tests and a clear README](../p1-20/README.md)
