# Strings, lists, tuples, sets, dictionaries

Phase 1 · Week 2: basics

## Concept

Lists preserve order and duplicates. Tuples fix the sequence of references. Sets deduplicate hashable values and dictionaries associate unique keys with values. Strings are immutable.

## Worked example

For ["tea", "tea", "milk"], a set answers membership but loses counts. A frequency dictionary preserves both counts.

~~~python
counts = {}
for name in ["tea", "tea", "milk"]:
    counts[name] = counts.get(name, 0) + 1
assert counts["tea"] == 2
print(sorted(counts.items()))
~~~

## Try it

Build a counter with dict.get and return sorted pairs without modifying the input.

## Check your reasoning

The sorted pairs are milk with 1 and tea with 2. Sorting the dictionary items creates a separate sequence. A set alone cannot recover how often each name appeared.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Conditionals and loops](../p1-2/README.md) · [Next — Functions, scope, lambda, recursion](../p1-4/README.md)
