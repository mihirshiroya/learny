# I can build a small program from a written spec in one day

Phase 1 · Exit test

## Concept

Translate a specification into examples before coding. Separate parsing, core computation and presentation so you can test each independently.

### Translate a requirement into acceptance cases

Imagine the requirement “warn when monthly spending exceeds the budget”. Decide which records count, how refunds affect spending and what happens exactly at the threshold.

1. Write a table for totals of 999, 1000 and 1001 cents against a 1000-cent budget.
2. Implement a pure function returning a boolean and test all three inputs before adding CLI text.
3. Add date selection and input validation separately. Demonstrate how a rejected transaction affects the final report.

> [!WARNING]
> If the word exceeds changes to reaches, exactly one boundary expectation should change. This makes the requirement easy to audit.

## Worked example

For a daily spending limit, specify whether spending exactly the limit counts as over before implementing the comparison.

## Try it

Timebox a new CLI and demonstrate a happy path and two invalid inputs.

## Check your reasoning

State whether equality exceeds the limit, encode that decision in a test and finish a complete path from input to output before adding optional flags.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — At least 15 tests and a clear README](../p1-20/README.md) · [Next — I can explain list vs dictionary and when to use a class](../p1-22/README.md)
