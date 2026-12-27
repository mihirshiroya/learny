# Create one repository per phase (or one with phase folders)

Phase 0 · Project: Portfolio repository

## Concept

A project boundary lets readers reproduce one experiment independently. Keep raw data, source and tests separate.

### Choose repository boundaries

A shared repository makes it easy to reuse common fixtures. Separate repositories help when projects require incompatible tools or independent release cycles.

1. Start with a folder per phase and one root index.
2. Put sample data and tests next to the program that consumes them. Use relative paths anchored to the project.
3. When a project needs its own deployment or license, split it with its history and document the new location.

> [!WARNING]
> A shared environment can conceal undeclared dependencies. Recreate each project from documented inputs before calling it portable.

## Worked example

A phase folder might contain src/, tests/, README.md and a dependency lock. Document how to fetch omitted datasets.

## Try it

Clone into a clean folder and check that one phase runs without files from your home directory.

## Check your reasoning

A self-contained phase needs an entry point and declared dependencies. Ignore caches, environments and private inputs. A fresh clone should succeed with the documented sample data.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Previous — Create a profile README with your 8-month plan](../p0-6/README.md) · [Next — Start a weekly learning log](../p0-8/README.md)
