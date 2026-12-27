# Git: init, commit, branch, merge, pull request

Phase 0 · Tools

## Concept

Git stores snapshots. The index holds what the next commit will include. A branch names a moving tip, so merging combines histories.

## Worked example

In a scratch repository run git init, git switch -c notes, edit a file, git add notes.md and git diff --cached before committing.

## Try it

Compare the staged version with a second unstaged edit. Predict what reviewers will see.

## Check your reasoning

The next commit contains the staged snapshot. git diff shows later edits and git diff --cached shows what is staged. Editing a file after staging does not automatically update that snapshot.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Previous — Terminal basics: files, folders, pipes, environment variables](../p0-2/README.md) · [Next — GitHub account, README writing in Markdown](../p0-4/README.md)
