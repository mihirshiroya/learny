# Variables, data types, operators

Phase 1 · Week 2: basics

## Concept

Names refer to objects. Operations depend on operand types, so text from input must be converted before numeric arithmetic.

### How Python decides what an operator means

Imagine a checkout form that receives a quantity of three and a price of two dollars. The browser submits text. Before multiplying, decide whether you want a number of dollars or a string repeated twice. A Python name has no permanent type declaration by default. Its current object supplies the behavior.

1. Bind `quantity = "3"`. The quotes tell Python to create a string. Use `type(quantity)` to check that assumption.
2. Evaluate `quantity * 2`. A string implements repetition for integer multipliers. Two copies of the character form the text `"33"`.
3. Convert once at the input boundary with `int(quantity)`. The same operator now performs arithmetic and returns the integer 6.

> [!WARNING]
> Conversion is a decision about valid input. `int("3.5")` raises ValueError. Converting through float and truncating would silently drop half a unit.

## Worked example

| Expression | Result | Type | Reason |
|---|---|---|---|
| `"3" + "2"` | `"32"` | str | Concatenate |
| `3 + 2` | `5` | int | Add |
| `3 / 2` | `1.5` | float | True division |
| `3 // 2` | `1` | int | Floor the quotient |
| `3 == "3"` | `False` | bool | The values have different representations and compare unequal |

The expression "3" * 2 repeats text to produce "33". int("3") * 2 yields 6. Integer floor division rounds down even for negatives.

~~~python
print("3" * 2, int("3") * 2)
q, r = divmod(-7, 3)
assert 3 * q + r == -7
print(q, r)
~~~

~~~output
33 6
-3 2
~~~

## Try it

Predict -7 // 3 and -7 % 3, then reconstruct the dividend.

## Check your reasoning

The quotient is −3 and the remainder is 2 because −3×3+2=−7. For a positive divisor the remainder lies between zero inclusive and the divisor exclusive.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — I can clone, branch, commit and open a pull request without a guide](../p0-9/README.md) · [Next — Conditionals and loops](../p1-2/README.md)
