# Strings, lists, tuples, sets, dictionaries

Phase 1 · Week 2: basics

## Concept

Lists preserve order and duplicates. Tuples fix the sequence of references. Sets deduplicate hashable values and dictionaries associate unique keys with values. Strings are immutable.

### Choose a container by the question

A shopping history has several useful views. A list answers what happened first. A set answers which products occurred. A dictionary answers how often each product occurred. These views preserve different amounts of information.

1. Read the first tea. The empty dictionary has no key for tea, so `get` supplies zero and the assignment stores one.
2. Read tea again. The previous value is one, so overwrite it with two. Milk starts its own counter.
3. Sort the final key-value pairs for display. Keeping counts takes space proportional to the number of different products.

> [!WARNING]
> A tuple can contain a mutable list. The tuple prevents replacing a slot, but the contained list can still change. A tuple is hashable only if all its components are hashable.

## Worked example

| Need | Container | Cost for n elements |
|---|---|---|
| Read by index | list or tuple | O(1) |
| Find a value by scanning | list | O(n) worst case |
| Test membership | set | O(1) average |
| Retrieve a value by key | dict | O(1) average |

For ["tea", "tea", "milk"], a set answers membership but loses counts. A frequency dictionary preserves both counts.

~~~python
counts = {}
for name in ["tea", "tea", "milk"]:
    counts[name] = counts.get(name, 0) + 1
assert counts["tea"] == 2
print(sorted(counts.items()))
~~~

~~~output
[('milk', 1), ('tea', 2)]
~~~

## Try it

Build a counter with dict.get and return sorted pairs without modifying the input.

## Check your reasoning

The sorted pairs are milk with 1 and tea with 2. Sorting the dictionary items creates a separate sequence. A set alone cannot recover how often each name appeared.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Conditionals and loops](../p1-2/README.md) · [Next — Functions, scope, lambda, recursion](../p1-4/README.md)
