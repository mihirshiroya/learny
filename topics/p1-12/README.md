# pytest unit tests

Phase 1 · Week 5: engineering

## Concept

Unit tests isolate one behavior and assert an observable result. Parameterization makes boundary cases visible without duplicating setup.

### Design a test that detects a real defect

A test should distinguish a correct implementation from a plausible incorrect one. Work backward from a mistake such as ignoring refunds and choose the smallest input that exposes it.

1. Arrange an expense of 750 cents and a refund of 150 cents. Use integer units so equality is exact.
2. Call the operation once. Check the net amount against 600 rather than recomputing it with the same algorithm.
3. Temporarily ignore negative entries in a practice copy. A useful test now fails with 750 instead of 600.

> [!WARNING]
> Examples using the built-in sum illustrate assertions. In a project import the actual ledger function so the tests exercise your own code.

## Worked example

Use pytest.mark.parametrize for empty, singleton and mixed totals. Use pytest.raises for malformed dates.

~~~python
# Save as test_total.py and run python -m pytest test_total.py
def test_empty():
    assert sum([]) == 0

def test_refund():
    assert sum([750, -150]) == 600

test_empty()
test_refund()
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Change a comparison from greater-than to greater-or-equal. Add a test that detects the difference.

## Check your reasoning

A boundary mutation survives if the expected output never changes. For a zero threshold, check whether a zero-valued record is retained by counting rows instead of comparing totals.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Type hints](../p1-11/README.md) · [Next — Virtual environments and dependencies](../p1-13/README.md)
