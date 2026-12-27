# Add, edit, delete and filter expenses

Phase 1 · Project: Expense tracker CLI

## Concept

Stable IDs survive sorting and filtering. Updating a displayed row by position risks editing a different record in storage.

## Worked example

After filtering to groceries, displayed row zero may have ID 17. Delete by ID 17, then recompute the view.

~~~python
ledger = {17: ("tea", 250), 18: ("tea", 250)}
ledger[18] = ("tea", 300)
del ledger[17]
assert [k for k, (name, _) in ledger.items() if name == "tea"] == [18]
~~~

## Try it

Test two identical expenses and delete exactly one by ID.

## Check your reasoning

The surviving record must retain its original ID. Filtering should be a derived view of the source data. Never use a visible row number as a durable key.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Code style with ruff](../p1-16/README.md) · [Next — Save to CSV or JSON with input validation](../p1-18/README.md)
