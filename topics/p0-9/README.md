# I can clone, branch, commit and open a pull request without a guide

Phase 0 · Exit test

## Concept

A pull request compares a head branch with a base. Reviewing that difference catches unrelated generated files before merging.

## Worked example

Clone your repository, create a docs branch, commit a correction, push that branch and open a comparison against main.

## Try it

Use a fresh clone to repeat the sequence. Explain which commands change local state and which contact GitHub.

## Check your reasoning

Creating a branch and committing are local. Cloning reads a remote, pushing writes a remote and opening a pull request starts a review. Verify the diff lists only intended changes.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Previous — Start a weekly learning log](../p0-8/README.md) · [Next — Variables, data types, operators](../p1-1/README.md)
