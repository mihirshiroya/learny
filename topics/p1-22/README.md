# I can explain list vs dictionary and when to use a class

Phase 1 · Exit test

## Concept

Sequence access answers questions about position. A dictionary indexes by identity. A class becomes useful when operations must preserve shared invariants.

## Worked example

Use a list for transaction order and a dictionary for lookup by ID. A Ledger can own updates to both.

## Try it

Explain the memory cost of keeping both indexes and test that deleting a record updates each.

## Check your reasoning

Both indexes use additional memory proportional to the number of records if they store references. Keep mutation methods together and check both indexes after a delete and a failed insert.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — I can build a small program from a written spec in one day](../p1-21/README.md) · [Next — Big-O time and space](../p2-1/README.md)
