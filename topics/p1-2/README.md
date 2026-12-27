# Conditionals and loops

Phase 1 · Week 2: basics

## Concept

A for loop consumes an iterable one element at a time. A conditional selects the first matching branch. Keep a running invariant such as the sum of accepted rows.

### Read a loop one iteration at a time

An accumulator should have a meaning that stays true before and after every iteration. Here it contains the sum of positive amounts already examined. This simple statement lets you check a long loop using a short trace.

1. Start with zero because the processed prefix is empty. Reading 8 raises the total to 8.
2. On −2 the condition succeeds and `continue` jumps directly to the next iteration. Zero follows the same branch.
3. The final 4 reaches the addition. The total is now 12 and every row has been considered once.

> [!WARNING]
> Use `break` only when later values cannot matter. A refund in the middle of a ledger rarely means all later transactions are invalid.

## Worked example

| Amount | Total before | Branch | Total after |
|---:|---:|---|---:|
| 8 | 0 | Add | 8 |
| −2 | 8 | Skip | 8 |
| 0 | 8 | Skip | 8 |
| 4 | 8 | Add | 12 |

For amounts [8, -2, 0, 4], skipping nonpositive entries leaves a sum of 12. Breaking at the first negative would leave 8.

~~~python
total = 0
for amount in [8, -2, 0, 4]:
    if amount <= 0:
        continue
    total += amount
assert total == 12
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Write both loops and test empty input and an all-negative list.

## Check your reasoning

Skipping produces 12 and stopping produces 8. Both loops should yield zero on empty input when the accumulator starts at zero. The output depends on whether a bad record invalidates subsequent records.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Variables, data types, operators](../p1-1/README.md) · [Next — Strings, lists, tuples, sets, dictionaries](../p1-3/README.md)
