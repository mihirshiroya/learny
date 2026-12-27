# pytest unit tests

Phase 1 · Week 5: engineering

## Concept

Unit tests isolate one behavior and assert an observable result. Parameterization makes boundary cases visible without duplicating setup.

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

## Try it

Change a comparison from greater-than to greater-or-equal. Add a test that detects the difference.

## Check your reasoning

A boundary mutation survives if the expected output never changes. For a zero threshold, check whether a zero-valued record is retained by counting rows instead of comparing totals.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Type hints](../p1-11/README.md) · [Next — Virtual environments and dependencies](../p1-13/README.md)
