# Monthly summary report

Phase 1 · Project: Expense tracker CLI

## Concept

Group by calendar year and month together. Store cents as integers to avoid cumulative binary rounding.

### Pick a grouping key that preserves meaning

A monthly report first chooses which transactions belong together, then reduces each group to one number. Mapping a date to just its month discards the year and creates subtle errors after twelve months.

1. Parse both dates and format them as four-digit year plus two-digit month. This also makes alphabetical order chronological.
2. For each record, add its amount to the bucket for that key. Counter starts unseen keys at zero.
3. Compare the grand total with the source total and inspect one bucket manually. A correct grand total can still hide incorrect month assignments.

> [!WARNING]
> Convert timestamps to the reporting timezone before taking the calendar month. Midnight UTC can fall on the previous local day.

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

~~~output
Counter({'2026-01': 400, '2025-01': 300})
~~~

## Try it

Reconcile the sum of all monthly totals to the sum of all records.

## Check your reasoning

January 2025 and January 2026 belong to separate buckets. Their sum must match the original cents total. Validate dates before slicing strings, especially when formats vary.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Save to CSV or JSON with input validation](../p1-18/README.md) · [Next — At least 15 tests and a clear README](../p1-20/README.md)
