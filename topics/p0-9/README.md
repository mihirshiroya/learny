# I can clone, branch, commit and open a pull request without a guide

Phase 0 · Exit test

## Concept

A pull request compares a head branch with a base. Reviewing that difference catches unrelated generated files before merging.

### Rehearse a review from both sides

Cloning creates a local copy and a remote reference. A pull request compares committed versions on the host. Reviewers cannot see local drafts that were never pushed.

1. Use a documentation-only branch and make one intentional edit.
2. Check the staged diff, commit it and push the branch to your own remote.
3. Check the comparison against the intended base. Ask what else would be included if the branch started from the wrong commit.

> [!WARNING]
> A clean working directory does not prove the branch reached the remote. Check the upstream and commit identifier.

## Worked example

Clone your repository, create a docs branch, commit a correction, push that branch and open a comparison against main.

## Try it

Use a fresh clone to repeat the sequence. Explain which commands change local state and which contact GitHub.

## Check your reasoning

Creating a branch and committing are local. Cloning reads a remote, pushing writes a remote and opening a pull request starts a review. Verify the diff lists only intended changes.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Previous — Start a weekly learning log](../p0-8/README.md) · [Next — Variables, data types, operators](../p1-1/README.md)
