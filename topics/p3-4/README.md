# Eigenvalues, eigenvectors, SVD

Phase 3 · Weeks 9-10: linear algebra

## Concept

An eigenvector keeps its direction up to scaling. SVD expresses a rectangular transformation as rotations or reflections around a diagonal scaling step.

## Worked example

A diagonal matrix with entries 3 and 1 stretches the first coordinate threefold. Its singular values are 3 and 1.

~~~python
import numpy as np
a = np.diag([3., 1.])
u, s, vt = np.linalg.svd(a)
approx = (u[:, :1] * s[:1]) @ vt[:1]
assert np.linalg.norm(a - approx) == 1
~~~

## Try it

Set the smaller singular value to zero and measure reconstruction error.

## Check your reasoning

Removing the smaller singular value leaves diagonal entries 3 and 0. The Frobenius reconstruction error is 1, equal to the discarded singular value in this two-dimensional case.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Determinant, inverse, rank](../p3-3/README.md) · [Next — Derivatives and partial derivatives](../p3-5/README.md)
