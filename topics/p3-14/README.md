# Matrix operations with tests against NumPy

Phase 3 · Project: Math-from-scratch library

## Concept

Reference tests compare shape and values. Floating-point operations can differ slightly when sums are evaluated in a different order.

## Worked example

Compare a hand-written product with numpy.testing.assert_allclose and check the shape separately.

## Try it

Test rectangular inputs, an identity matrix and incompatible dimensions.

## Check your reasoning

Reject inner-dimension mismatches even when broadcasting could produce some array. Use absolute tolerance near zero and relative tolerance for values with large magnitude.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Maximum likelihood; entropy and cross-entropy](../p3-13/README.md) · [Next — PCA using eigen decomposition](../p3-15/README.md)
