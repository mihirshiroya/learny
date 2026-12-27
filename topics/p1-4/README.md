# Functions, scope, lambda, recursion

Phase 1 · Week 3: structure

## Concept

Parameters are local bindings. A function can return a value or another function. Recursive calls require a smaller input and a stopping condition.

### Understand a recursive call stack

A function call creates local bindings. A recursive invocation gets a fresh binding for the same parameter name. Suspended calls remember the work remaining after their child returns.

1. Calling `factorial(3)` leaves a multiplication by three waiting for the result of the call with two.
2. The calls with two and one suspend in the same way. The zero case returns one without another call.
3. The waiting multiplications produce one, two and finally six. A loop can store this partial product in one variable instead.

> [!WARNING]
> A base case alone is insufficient. Check that every accepted input moves closer to it. Validate the input domain before entering recursion.

## Worked example

| Call | Pending expression | Returned value |
|---|---|---:|
| f(3) | 3 × f(2) | 6 |
| f(2) | 2 × f(1) | 2 |
| f(1) | 1 × f(0) | 1 |
| f(0) | Base case | 1 |

A sort key lambda row: row["cost"] extracts one number per record. Recursive factorial uses f(0)=1 and f(n)=n*f(n-1).

~~~python
def factorial(n):
    if n < 0:
        raise ValueError("negative input")
    return 1 if n == 0 else n * factorial(n - 1)

assert factorial(4) == 24
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Trace three calls. Reject negative arguments and compare with an iterative version.

## Check your reasoning

The call chain for 3 is 3→2→1→0. Unwinding multiplies 1×1×2×3. Both solutions do linear work, but the iterative one avoids a growing Python call stack.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Strings, lists, tuples, sets, dictionaries](../p1-3/README.md) · [Next — Modules and packages](../p1-5/README.md)
