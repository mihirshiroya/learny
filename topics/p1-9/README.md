# Comprehensions, iterators, generators

Phase 1 · Week 4: deeper Python

## Concept

A comprehension constructs a result eagerly. A generator suspends at yield and resumes when next is called. A consumed iterator cannot replay its input.

### What a generator remembers

A generator computes only the next requested item. It stores a suspended computation and a position in its input. It is useful for processing files that do not fit comfortably in memory.

1. Creating the generator for squares prepares the iteration without constructing the complete output list.
2. The first sum requests 0, 1, 4 and 9. After the last item the iterator signals exhaustion.
3. The second sum starts from that exhausted state. No values arrive, so it returns its initial value of zero.

> [!WARNING]
> If you need two independent passes, create a function that returns a new generator or deliberately materialize a bounded result.

## Worked example

For g = (n*n for n in range(4)), sum(g) gives 14 and a second sum(g) gives 0.

~~~python
squares = (i*i for i in range(4))
assert sum(squares) == 14
assert sum(squares) == 0
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Stream nonempty lines from a file and compare peak memory against readlines.

## Check your reasoning

A generator holds iteration state instead of all records. Peak memory can still grow if you collect every result into a list. Compare streaming aggregation with materializing a list under the same workload.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — OOP: classes, inheritance, dataclasses](../p1-8/README.md) · [Next — Decorators and context managers](../p1-10/README.md)
