# At least 15 tests and a clear README

Phase 1 · Project: Expense tracker CLI

## Concept

A useful suite covers input boundaries, transformations, persistence and user-visible errors. Test names should specify expected behavior.

### Build a test matrix

A feature list becomes a test plan when each row pairs one risk with a concrete expected result. Allocate cases across valid behavior, boundary behavior and recovery.

1. For validation cover missing amount, malformed number, invalid date, zero and valid input.
2. For mutations cover create, edit, deletion and a filter that must leave storage unchanged.
3. For persistence cover an empty file policy, Unicode and recovery after invalid input. Finish with three reports spanning dates and refunds.

> [!WARNING]
> Many nearly identical passing cases can leave a major branch untested. Review whether each case catches a distinct failure.

## Worked example

Plan five validation cases, four mutations, three file round trips and three report cases. Include exact CLI examples in the README.

## Try it

Run all fifteen in a new directory and record a reproducible command.

## Check your reasoning

A meaningful test fails when its behavior is broken. Include a bad date, a duplicate-looking record with a different ID and a month crossing a year boundary alongside normal cases.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Monthly summary report](../p1-19/README.md) · [Next — I can build a small program from a written spec in one day](../p1-21/README.md)
