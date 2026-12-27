# Functions, scope, lambda, recursion

Phase 1 · Week 3: structure

## Concept

Parameters are local bindings. A function can return a value or another function. Recursive calls require a smaller input and a stopping condition.

## Worked example

A sort key lambda row: row["cost"] extracts one number per record. Recursive factorial uses f(0)=1 and f(n)=n*f(n-1).

~~~python
def factorial(n):
    if n < 0:
        raise ValueError("negative input")
    return 1 if n == 0 else n * factorial(n - 1)

assert factorial(4) == 24
~~~

## Try it

Trace three calls. Reject negative arguments and compare with an iterative version.

## Check your reasoning

The call chain for 3 is 3→2→1→0. Unwinding multiplies 1×1×2×3. Both solutions do linear work, but the iterative one avoids a growing Python call stack.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Strings, lists, tuples, sets, dictionaries](../p1-3/README.md) · [Next — Modules and packages](../p1-5/README.md)
