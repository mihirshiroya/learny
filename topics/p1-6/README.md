# Exceptions and debugging

Phase 1 · Week 3: structure

## Concept

Exceptions separate the successful path from failure. The last traceback frame usually identifies the failing operation. Catch only failures you can handle.

## Worked example

int("oops") raises ValueError. A missing amount key raises KeyError and deserves a different message.

~~~python
def parse(row, line):
    try:
        return int(row["cents"])
    except ValueError as error:
        raise ValueError(f"Bad amount on line {line}") from error

assert parse({"cents": "500"}, 3) == 500
~~~

## Try it

Return the invalid row number and preserve the original error with raise ... from exc.

## Check your reasoning

Use a separate missing-field check for KeyError and a conversion check for ValueError. Chaining the new exception preserves the original traceback for diagnosis.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Modules and packages](../p1-5/README.md) · [Next — File handling: text, CSV, JSON](../p1-7/README.md)
