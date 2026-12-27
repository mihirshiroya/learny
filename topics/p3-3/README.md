# Determinant, inverse, rank

Phase 3 · Weeks 9-10: linear algebra

## Concept

Rank counts independent directions. A square matrix with zero determinant collapses volume and has no inverse. Solving a linear system directly avoids explicitly forming an inverse.

## Worked example

Rows (1,2) and (2,4) describe one direction. Doubling the first measurement gives no new information.

~~~python
import numpy as np
a = np.array([[1, 2], [2, 4]])
assert np.linalg.matrix_rank(a) == 1
w = np.linalg.lstsq(a, [3, 6], rcond=None)[0]
np.testing.assert_allclose(a @ w, [3, 6])
~~~

## Try it

Try numpy.linalg.solve on this singular matrix and compare with a least-squares solution.

## Check your reasoning

The system has infinitely many solutions for targets (3,6). Least squares returns a minimum-norm solution near (0.6,1.2). An inconsistent target instead leaves a nonzero residual.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Matrix multiplication and transformations](../p3-2/README.md) · [Next — Eigenvalues, eigenvectors, SVD](../p3-4/README.md)
