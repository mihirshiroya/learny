# Decorators and context managers

Phase 1 · Week 4: deeper Python

## Concept

A decorator wraps a callable to add behavior. A context manager brackets a resource lifetime and can clean up even when the block raises.

## Worked example

A timing decorator can use try/finally to report duration. With open(...) as stream closes the file on every exit.

~~~python
from contextlib import contextmanager
from time import perf_counter

@contextmanager
def timer():
    start = perf_counter()
    try:
        yield
    finally:
        print(perf_counter() - start)

@timer()
def work():
    return sum(range(1000))

assert work() == 499500
~~~

## Try it

Use functools.wraps to preserve the name. Raise an error inside a managed block and check stream.closed.

## Check your reasoning

The finally block runs during exception unwinding. A file opened with a context manager should report closed after leaving the block. Returning from finally can accidentally suppress the original exception.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Comprehensions, iterators, generators](../p1-9/README.md) · [Next — Type hints](../p1-11/README.md)
