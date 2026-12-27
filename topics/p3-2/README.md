# Matrix multiplication and transformations

Phase 3 · Weeks 9-10: linear algebra

## Concept

Each output entry is a row-column dot product. The inner dimensions must agree. Applying B then A corresponds to the product AB on column vectors.

### Batch several predictions together

A design matrix has one row per observation and one column per feature. A weight matrix has one column per output. Matrix multiplication computes all observation-output pairings in one operation.

1. Take the observation (1,2) and columns (2,1) and (0,3). The first output is 1×2+2×1=4.
2. The second output is 1×0+2×3=6. The row therefore becomes (4,6).
3. Stacking another observation adds a row to the output without changing the learned weights.

> [!WARNING]
> Two square matrices can fit in either order and still give different answers. Match the meaning of each axis, even when shape checks pass.

## Worked example

A 4×3 batch times 3×2 weights yields four rows of two predictions. Exchanging operands fails here.

~~~python
import numpy as np
x = np.arange(12).reshape(4, 3)
w = np.arange(6).reshape(3, 2)
assert (x @ w)[0, 1] == x[0] @ w[:, 1]
print((x @ w).shape)
~~~

~~~output
(4, 2)
~~~

## Try it

Compute one entry by hand and compare it with the NumPy @ operator.

## Check your reasoning

For the code’s first row and second column, 0×1+1×3+2×5=13. Matrix multiplication sums over the shared dimension while elementwise multiplication keeps corresponding entries separate.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Vectors, matrices, dot product, norms](../p3-1/README.md) · [Next — Determinant, inverse, rank](../p3-3/README.md)
