# I can explain list vs dictionary and when to use a class

Phase 1 · Exit test

## Concept

Sequence access answers questions about position. A dictionary indexes by identity. A class becomes useful when operations must preserve shared invariants.

### Maintain two consistent views

For a timeline you want insertion order. For editing you want direct lookup. A dictionary keyed by stable ID already preserves insertion order in modern Python, so check whether a second index is necessary.

1. Start with a dictionary and list its values in insertion order. Replacing an existing key keeps its position.
2. For a report sorted by amount, build a temporary sorted list of references. Do not reorder the underlying ledger.
3. When frequent independent ordering becomes necessary, hide both structures behind one mutation method and assert matching IDs after every change.

> [!WARNING]
> Two indexes introduce synchronization work. Use one source of truth when the second view is cheap to derive.

## Worked example

Use a list for transaction order and a dictionary for lookup by ID. A Ledger can own updates to both.

## Try it

Explain the memory cost of keeping both indexes and test that deleting a record updates each.

## Check your reasoning

Both indexes use additional memory proportional to the number of records if they store references. Keep mutation methods together and check both indexes after a delete and a failed insert.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — I can build a small program from a written spec in one day](../p1-21/README.md) · [Next — Big-O time and space](../p2-1/README.md)
