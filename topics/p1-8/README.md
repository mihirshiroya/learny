# OOP: classes, inheritance, dataclasses

Phase 1 · Week 4: deeper Python

## Concept

A class combines state with behavior. A dataclass generates initialization and comparisons from annotated fields. Inheritance should preserve the base contract.

### Represent a business concept explicitly

A list such as `[250, "tea"]` leaves readers guessing about units and order. A dataclass gives the fields names, creates an initializer and defines comparisons in terms of field values.

1. Construct an Expense with cents and category. Two instances with matching values compare equal even though they are separate objects.
2. Use a post-initialization check to enforce a positive amount if refunds are represented separately.
3. Keep reporting in a separate function that accepts expenses. There is no need for a report to inherit from an expense.

> [!WARNING]
> An annotation like `cents: int` does not enforce runtime type checking. Validate values entering from user input.

## Worked example

An immutable Expense record can hold cents and date. A report can contain expenses without inheriting from Expense.

~~~python
from dataclasses import dataclass
@dataclass(frozen=True)
class Expense:
    cents: int
    category: str

assert Expense(250, "tea") == Expense(250, "tea")
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Implement a frozen record and test equality. Decide whether a refund fits the same invariants.

## Check your reasoning

A frozen dataclass blocks ordinary reassignment but does not freeze nested mutable objects. Choose either signed amounts or a separate transaction type and enforce the same convention throughout the ledger.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — File handling: text, CSV, JSON](../p1-7/README.md) · [Next — Comprehensions, iterators, generators](../p1-9/README.md)
