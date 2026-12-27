# Start a weekly learning log

Phase 0 · Project: Portfolio repository

## Concept

A learning log captures decisions and errors while context is fresh. Recording predictions makes progress easier to judge.

### Use an error log as a debugging tool

A weekly note can become a small experiment. Record what you thought a program would do and isolate a case where it behaved differently.

1. Write the input and predicted row count before running a join.
2. If the count doubles, list the key frequencies on each side and isolate a repeated key.
3. Store the smallest failing input next to a test and link it in your log. Revisit the same example a week later.

> [!WARNING]
> Record the cause, not just the last command you ran. Otherwise the next similar error will look unrelated.

## Worked example

Write “expected 12 rows, got 24 because join keys repeated” and link the fix and regression test.

## Try it

Add a dated entry with a question you can answer next week without notes.

## Check your reasoning

Record a prediction, the observation that contradicted it and a test preventing recurrence. On review, try predicting the result again before reading the fix.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Previous — Create one repository per phase (or one with phase folders)](../p0-7/README.md) · [Next — I can clone, branch, commit and open a pull request without a guide](../p0-9/README.md)
