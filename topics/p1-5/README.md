# Modules and packages

Phase 1 · Week 3: structure

## Concept

Python imports a module once per interpreter under its module name. A package groups related modules behind stable import paths.

### Separate reusable code from startup behavior

Consider a script that reads a CSV immediately when imported. A test importing its totals function accidentally touches the filesystem before it can supply a fixture. Imports execute the module body.

1. Place `def total(rows): return sum(rows)` in a file named ledger.py.
2. Move file reading into a main function guarded by `if __name__ == "__main__":`.
3. From a different file import total and call it with a short list. There should be no prompt or file access.

> [!WARNING]
> Avoid file names such as json.py and random.py in a project that imports those standard modules. Local names can shadow installed modules.

## Worked example

Place totals in ledger/report.py and import it with from ledger.report import totals. Keep command-line parsing behind a main guard.

## Try it

Import your package from a test. Confirm importing does not prompt for input or write files.

## Check your reasoning

Move argument parsing into main and call it only when __name__ equals "__main__". Keep reusable functions independent of terminal state so tests can supply their own inputs.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Functions, scope, lambda, recursion](../p1-4/README.md) · [Next — Exceptions and debugging](../p1-6/README.md)
