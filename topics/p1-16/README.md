# Code style with ruff

Phase 1 · Week 5: engineering

## Concept

Formatting standardizes layout. Linting finds patterns such as unused imports or undefined names that formatting alone cannot repair.

### Keep linting and formatting predictable

A team needs one set of rules applied consistently across editors and automated checks. Ruff reads project configuration and can report issues without changing files.

1. Create a scratch file with an unused import and an expression with inconsistent spacing.
2. Run `ruff check` against the file and read the diagnostic code. Then run the formatter in check mode.
3. Fix each issue and inspect the diff. Run tests afterward to catch accidental changes in behavior.

> [!WARNING]
> An import can perform registration as a side effect. Review automatic removals in initialization files before accepting them.

## Worked example

Run ruff check . followed by ruff format --check . to separate semantic warnings from style drift.

## Try it

Introduce an unused import and inconsistent spacing. Identify which check reports each.

## Check your reasoning

Linting reports the unused import, usually F401. Formatting reports layout changes. The checks may overlap on some rules, so keep one agreed formatting configuration.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — async / await basics](../p1-15/README.md) · [Next — Add, edit, delete and filter expenses](../p1-17/README.md)
