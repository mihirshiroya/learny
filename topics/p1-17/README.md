# Add, edit, delete and filter expenses

Phase 1 · Project: Expense tracker CLI

## Concept

Stable IDs survive sorting and filtering. Updating a displayed row by position risks editing a different record in storage.

### Protect identity during edits

A display position is only meaningful for the current sort and filter. Editing an expense by that position can mutate a different item when the view changes.

1. Create two identical expenses with different identifiers. Change the second amount and filter to show only the larger one.
2. The filtered list now has one item at position zero. Its persistent ID must remain 18.
3. Delete ID 17 in the source ledger and rebuild the view. The edited item survives with its new amount.

> [!WARNING]
> Avoid generating a new ID from the current count. Deleting an earlier record can make the next generated number collide with a surviving record.

## Worked example

After filtering to groceries, displayed row zero may have ID 17. Delete by ID 17, then recompute the view.

~~~python
ledger = {17: ("tea", 250), 18: ("tea", 250)}
ledger[18] = ("tea", 300)
del ledger[17]
assert [k for k, (name, _) in ledger.items() if name == "tea"] == [18]
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Test two identical expenses and delete exactly one by ID.

## Check your reasoning

The surviving record must retain its original ID. Filtering should be a derived view of the source data. Never use a visible row number as a durable key.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Code style with ruff](../p1-16/README.md) · [Next — Save to CSV or JSON with input validation](../p1-18/README.md)
