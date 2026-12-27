# Comprehensions, iterators, generators

Phase 1 · Week 4: deeper Python

## Concept

A comprehension constructs a result eagerly. A generator suspends at yield and resumes when next is called. A consumed iterator cannot replay its input.

## Worked example

For g = (n*n for n in range(4)), sum(g) gives 14 and a second sum(g) gives 0.

~~~python
squares = (i*i for i in range(4))
assert sum(squares) == 14
assert sum(squares) == 0
~~~

## Try it

Stream nonempty lines from a file and compare peak memory against readlines.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — OOP: classes, inheritance, dataclasses](../p1-8/README.md) · [Next — Decorators and context managers](../p1-10/README.md)
