# Save to CSV or JSON with input validation

Phase 1 · Project: Expense tracker CLI

## Concept

Validate before committing changes. Parse dates and integer cents first, then write a temporary file and replace the destination on success.

### Save a complete snapshot

A safe save separates transformation from publication. Validate the entire set of records, serialize the next version and then replace the previous version as a single operation on the same filesystem.

1. Parse dates with a date library so February 30 fails before saving. Reject booleans where integer amounts are expected.
2. Serialize validated records and reopen the temporary output to verify that all required fields survived.
3. Use a same-directory temporary file and os.replace after successful close. Keep a backup policy for accidental logical errors.

> [!WARNING]
> Atomic replacement protects readers from partial files. It does not resolve two writers making conflicting changes simultaneously.

## Worked example

Reject a missing amount and impossible date before opening the destination for writing. Preserve the last valid snapshot.

~~~python
import json
from datetime import date
record = {"day": "2026-02-28", "cents": 500}
date.fromisoformat(record["day"])
if type(record["cents"]) is not int or record["cents"] <= 0:
    raise ValueError("Expected positive integer cents")
assert json.loads(json.dumps(record)) == record
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Simulate an interrupted save and confirm the original JSON still loads.

## Check your reasoning

A failed parse must leave the existing file unchanged. Write the new snapshot beside the destination and replace it after closing it. Test that errors clean up temporary files.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Add, edit, delete and filter expenses](../p1-17/README.md) · [Next — Monthly summary report](../p1-19/README.md)
