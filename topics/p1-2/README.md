# Conditionals and loops

Phase 1 · Week 2: basics

## Concept

A for loop consumes an iterable one element at a time. A conditional selects the first matching branch. Keep a running invariant such as the sum of accepted rows.

## Worked example

For amounts [8, -2, 0, 4], skipping nonpositive entries leaves a sum of 12. Breaking at the first negative would leave 8.

~~~python
total = 0
for amount in [8, -2, 0, 4]:
    if amount <= 0:
        continue
    total += amount
assert total == 12
~~~

## Try it

Write both loops and test empty input and an all-negative list.

## Check your reasoning

Skipping produces 12 and stopping produces 8. Both loops should yield zero on empty input when the accumulator starts at zero. The output depends on whether a bad record invalidates subsequent records.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Variables, data types, operators](../p1-1/README.md) · [Next — Strings, lists, tuples, sets, dictionaries](../p1-3/README.md)
