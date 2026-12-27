# Eigenvalues, eigenvectors, SVD

Phase 3 · Weeks 9-10: linear algebra

## Concept

An eigenvector keeps its direction up to scaling. SVD expresses a rectangular transformation as rotations or reflections around a diagonal scaling step.

### Interpret a low-rank approximation

Picture an array as a sum of simple patterns. Each singular triplet contributes a scaled outer product. Keeping only the strongest triplets compresses the representation.

1. For diagonal entries 3 and 1 the coordinate axes already align with the singular directions.
2. The squared Frobenius norm is 9+1=10. The dominant component retains 9/10 of this squared magnitude.
3. A rank-one reconstruction removes the second coordinate entirely. A vector along that direction now maps to zero.

> [!WARNING]
> A small global error can erase the only signal for an unusual subgroup. Evaluate downstream performance as well as matrix error.

## Worked example

A diagonal matrix with entries 3 and 1 stretches the first coordinate threefold. Its singular values are 3 and 1.

~~~python
import numpy as np
a = np.diag([3., 1.])
u, s, vt = np.linalg.svd(a)
approx = (u[:, :1] * s[:1]) @ vt[:1]
assert np.linalg.norm(a - approx) == 1
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Set the smaller singular value to zero and measure reconstruction error.

## Check your reasoning

Removing the smaller singular value leaves diagonal entries 3 and 0. The Frobenius reconstruction error is 1, equal to the discarded singular value in this two-dimensional case.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Determinant, inverse, rank](../p3-3/README.md) · [Next — Derivatives and partial derivatives](../p3-5/README.md)
