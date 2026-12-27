# Type hints

Phase 1 · Week 4: deeper Python

## Concept

Type hints document contracts for readers and static analyzers. Python usually does not enforce them at runtime.

### Make missing data part of the contract

A dictionary lookup with get has two possible results when the dictionary stores strings. It returns the stored value or the default, which is None. Calling a string method without handling both cases can fail.

1. Annotate the dictionary keys and values so the checker understands the successful path.
2. Branch on `value is None`. Return the fallback label only for a missing entry.
3. After that branch the checker can infer a string. Calling upper on an empty string is safe and preserves its meaning.

> [!WARNING]
> Using `value or "Unknown"` conflates an empty but present field with an absent key.

## Worked example

A lookup returning str or None requires a missing-value branch before calling upper. A type checker can flag the unchecked path.

~~~python
def label(names: dict[int, str], key: int) -> str:
    value = names.get(key)
    return "Unknown" if value is None else value.upper()

assert label({}, 2) == "Unknown"
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Run mypy on a missing-value example, narrow with an explicit check and rerun.

## Check your reasoning

Check value is None before calling upper. Testing only truthiness would also treat an empty string as missing. Type hints alone cannot validate JSON supplied by a user.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Decorators and context managers](../p1-10/README.md) · [Next — pytest unit tests](../p1-12/README.md)
