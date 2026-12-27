# Virtual environments and dependencies

Phase 1 · Week 5: engineering

## Concept

Virtual environments separate installations. A lock records resolved versions so later installations select the same dependencies.

### Debug installation conflicts

A project depends on direct packages and their transitive dependencies. A resolver searches for versions satisfying all constraints. Installing globally makes unrelated applications compete for those choices.

1. Create an isolated environment for a scratch application. Check the executable path before installing anything.
2. Install the declared dependencies and run `python -m pip check` to detect incompatible installed requirements.
3. Recreate the application from the locked versions in another directory. Compare behavior and versions before upgrading.

> [!WARNING]
> A version freeze records what was present. It can include unrelated tools if the original environment was already cluttered.

## Worked example

Two applications can require different pandas releases. Separate environments let both run without replacing a shared package.

## Try it

Create a clean environment from a lock and record Python and platform versions alongside test results.

## Check your reasoning

Recreate the environment without globally installed packages. A lock captures dependency choices, while interpreter version and native platform can still influence available builds.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — pytest unit tests](../p1-12/README.md) · [Next — HTTP and calling APIs](../p1-14/README.md)
