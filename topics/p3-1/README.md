# Vectors, matrices, dot product, norms

Phase 3 · Weeks 9-10: linear algebra

## Concept

A vector represents coordinates. The dot product sums paired products and measures alignment scaled by both lengths. The Euclidean norm is the square root of the self-dot product.

## Worked example

For x=(3,4), length is 5. Its dot product with (4,−3) is zero, so these nonzero vectors are perpendicular.

~~~python
import numpy as np
x, y = np.array([3., 4.]), np.array([4., -3.])
assert x @ y == 0
print(x / np.linalg.norm(x))
~~~

## Try it

Normalize both and check that scaling a vector changes its length but preserves direction for positive factors.

## Check your reasoning

Normalized coordinates are (0.6,0.8) and (0.8,−0.6). Their dot product remains zero. A zero vector has no unit direction and must be handled before dividing.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — I can state the complexity of each algorithm I used](../p2-19/README.md) · [Next — Matrix multiplication and transformations](../p3-2/README.md)
