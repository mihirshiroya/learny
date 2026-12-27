# Decorators and context managers

Phase 1 · Week 4: deeper Python

## Concept

A decorator wraps a callable to add behavior. A context manager brackets a resource lifetime and can clean up even when the block raises.

### Guarantee cleanup around a function

A context manager separates preparation from cleanup. The contextmanager decorator turns a generator that yields once into an object that can surround a block. The timer can also wrap a function.

1. Entering the context records the clock. Execution pauses at yield while the wrapped function runs.
2. The function returns its computed sum. The manager resumes and runs the finally block before passing that result to the caller.
3. If the function raises, cleanup still runs. The exception continues unless the manager deliberately suppresses it.

> [!WARNING]
> Timing includes overhead and varies by run. Compare repeated measurements of the same workload and keep setup costs consistent.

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

~~~output
<elapsed seconds>
~~~

## Try it

Use functools.wraps to preserve the name. Raise an error inside a managed block and check stream.closed.

## Check your reasoning

The finally block runs during exception unwinding. A file opened with a context manager should report closed after leaving the block. Returning from finally can accidentally suppress the original exception.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Comprehensions, iterators, generators](../p1-9/README.md) · [Next — Type hints](../p1-11/README.md)
