# Modules and packages

Phase 1 · Week 3: structure

## Concept

Python imports a module once per interpreter under its module name. A package groups related modules behind stable import paths.

## Worked example

Place totals in ledger/report.py and import it with from ledger.report import totals. Keep command-line parsing behind a main guard.

## Try it

Import your package from a test. Confirm importing does not prompt for input or write files.

## Check your reasoning

Move argument parsing into main and call it only when __name__ equals "__main__". Keep reusable functions independent of terminal state so tests can supply their own inputs.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Functions, scope, lambda, recursion](../p1-4/README.md) · [Next — Exceptions and debugging](../p1-6/README.md)
