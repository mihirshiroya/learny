# Git: init, commit, branch, merge, pull request

Phase 0 · Tools

## Concept

Git stores snapshots. The index holds what the next commit will include. A branch names a moving tip, so merging combines histories.

### Three places a change can live

Your working files, the index and the current commit can all contain different versions at the same time. This explains why a change visible in the editor sometimes disappears from a pull request.

1. Commit a file containing the word draft in a practice repository.
2. Change draft to reviewed and stage the file. Then change reviewed to final without staging again.
3. Run `git diff --cached` to see reviewed in the proposed commit and `git diff` to see the later edit.

> [!WARNING]
> A branch points to a commit. Uncommitted changes can travel with you when switching branches if Git can preserve them.

## Worked example

| File version | Working tree | Index | HEAD |
|---|---|---|---|
| After the first commit | draft | draft | draft |
| After staging the edit | reviewed | reviewed | draft |
| After editing again | final | reviewed | draft |
| After a normal commit | final | reviewed | reviewed |

In a scratch repository run git init, git switch -c notes, edit a file, git add notes.md and git diff --cached before committing.

## Try it

Compare the staged version with a second unstaged edit. Predict what reviewers will see.

## Check your reasoning

The next commit contains the staged snapshot. git diff shows later edits and git diff --cached shows what is staged. Editing a file after staging does not automatically update that snapshot.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Previous — Terminal basics: files, folders, pipes, environment variables](../p0-2/README.md) · [Next — GitHub account, README writing in Markdown](../p0-4/README.md)
