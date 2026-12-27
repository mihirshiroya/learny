# Vectors, matrices, dot product, norms

Phase 3 · Weeks 9-10: linear algebra

## Concept

A vector represents coordinates. The dot product sums paired products and measures alignment scaled by both lengths. The Euclidean norm is the square root of the self-dot product.

### Turn features into a prediction

A cafe sells three coffees and four teas. Represent quantities as a vector and unit prices as another vector. The dot product combines corresponding coordinates into one total.

1. With prices (5,2), the products are 15 and 8. Adding them gives revenue 23.
2. The quantity vector has length √(9+16)=5. Dividing by 5 gives (0.6,0.8), preserving the direction.
3. Compare the normalized vector with a second normalized sales vector to measure similarity of the product mix independently of overall volume.

> [!WARNING]
> Normalization changes the meaning of the score. Keep raw quantities when the question is about revenue.

## Worked example

~~~math
\mathbf{x}\cdot\mathbf{y}=\sum_{j=1}^{d}x_j y_j,\qquad \lVert\mathbf{x}\rVert_2=\sqrt{\mathbf{x}\cdot\mathbf{x}}
~~~

For x=(3,4), length is 5. Its dot product with (4,−3) is zero, so these nonzero vectors are perpendicular.

~~~python
import numpy as np
x, y = np.array([3., 4.]), np.array([4., -3.])
assert x @ y == 0
print(x / np.linalg.norm(x))
~~~

~~~output
[0.6 0.8]
~~~

## Try it

Normalize both and check that scaling a vector changes its length but preserves direction for positive factors.

## Check your reasoning

Normalized coordinates are (0.6,0.8) and (0.8,−0.6). Their dot product remains zero. A zero vector has no unit direction and must be handled before dividing.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — I can state the complexity of each algorithm I used](../p2-19/README.md) · [Next — Matrix multiplication and transformations](../p3-2/README.md)
