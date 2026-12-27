# Variables, data types, operators

Phase 1 · Week 2: basics

## Concept

Names refer to objects. Operations depend on operand types, so text from input must be converted before numeric arithmetic.

## Worked example

The expression "3" * 2 repeats text to produce "33". int("3") * 2 yields 6. Integer floor division rounds down even for negatives.

~~~python
print("3" * 2, int("3") * 2)
q, r = divmod(-7, 3)
assert 3 * q + r == -7
print(q, r)
~~~

## Try it

Predict -7 // 3 and -7 % 3, then reconstruct the dividend.

## Check your reasoning

The quotient is −3 and the remainder is 2 because −3×3+2=−7. For a positive divisor the remainder lies between zero inclusive and the divisor exclusive.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — I can clone, branch, commit and open a pull request without a guide](../p0-9/README.md) · [Next — Conditionals and loops](../p1-2/README.md)
