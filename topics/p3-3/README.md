# Determinant, inverse, rank

Phase 3 · Weeks 9-10: linear algebra

## Concept

Rank counts independent directions. A square matrix with zero determinant collapses volume and has no inverse. Solving a linear system directly avoids explicitly forming an inverse.

### Recognize redundant measurements

Suppose a model uses distances in metres and centimetres as two predictors. Every second value is exactly 100 times the first, so there is only one independent feature.

1. Write a predicted value as ax+b(100x). Collecting terms gives (a+100b)x.
2. The pairs (100,0) and (0,1) produce identical predictions for every row. Data alone cannot distinguish their separate contributions.
3. Remove the redundant feature or use a regularizer if a specific solution is needed. Compare predicted values and coefficient stability.

> [!WARNING]
> A nearly dependent system can have a nonzero determinant and still magnify small measurement errors. Inspect singular values or condition number.

## Worked example

Rows (1,2) and (2,4) describe one direction. Doubling the first measurement gives no new information.

~~~python
import numpy as np
a = np.array([[1, 2], [2, 4]])
assert np.linalg.matrix_rank(a) == 1
w = np.linalg.lstsq(a, [3, 6], rcond=None)[0]
np.testing.assert_allclose(a @ w, [3, 6])
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Try numpy.linalg.solve on this singular matrix and compare with a least-squares solution.

## Check your reasoning

The system has infinitely many solutions for targets (3,6). Least squares returns a minimum-norm solution near (0.6,1.2). An inconsistent target instead leaves a nonzero residual.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Matrix multiplication and transformations](../p3-2/README.md) · [Next — Eigenvalues, eigenvectors, SVD](../p3-4/README.md)
