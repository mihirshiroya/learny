# PCA using eigen decomposition

Phase 3 · Project: Math-from-scratch library

## Concept

PCA centers observations and ranks covariance eigenvectors by decreasing eigenvalue. Projection onto the leading axes retains maximal variance for that dimension.

### Recover the direction of a line

Centering removes the offset of a point cloud. The covariance matrix then describes variation around its center. A high-variance direction can represent many correlated features with one coordinate.

1. The points (1,2), (2,3), (3,4) have center (2,3). Subtract it to get (−1,−1), (0,0), (1,1).
2. The covariance matrix has identical rows (1,1). Its largest eigenvalue is 2 with unit direction (1,1)/√2.
3. Project each centered point onto that direction and multiply by its transpose to reconstruct the centered observations. Add the mean back.

> [!WARNING]
> Fit the mean and directions on training rows only. Reusing a PCA fitted to all rows leaks validation information.

## Worked example

Points near y=x have their first direction near (1,1) normalized. Flipping its sign represents the same axis.

~~~python
import numpy as np
x = np.array([[1, 2], [2, 3], [3, 4.]])
z = x - x.mean(axis=0)
values, axes = np.linalg.eigh(np.cov(z.T))
direction = axes[:, -1:]
restored = z @ direction @ direction.T + x.mean(axis=0)
np.testing.assert_allclose(restored, x)
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Use numpy.linalg.eigh and reconstruct the points from one component. Measure squared error.

## Check your reasoning

These points lie exactly on one line, so one centered component reconstructs them to rounding error. Reversing the component sign also reverses its scores, leaving the product unchanged.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Matrix operations with tests against NumPy](../p3-14/README.md) · [Next — Gradient descent with a loss-curve plot](../p3-16/README.md)
