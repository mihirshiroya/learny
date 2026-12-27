# PCA using eigen decomposition

Phase 3 · Project: Math-from-scratch library

## Concept

PCA centers observations and ranks covariance eigenvectors by decreasing eigenvalue. Projection onto the leading axes retains maximal variance for that dimension.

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

## Try it

Use numpy.linalg.eigh and reconstruct the points from one component. Measure squared error.

## Check your reasoning

These points lie exactly on one line, so one centered component reconstructs them to rounding error. Reversing the component sign also reverses its scores, leaving the product unchanged.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Matrix operations with tests against NumPy](../p3-14/README.md) · [Next — Gradient descent with a loss-curve plot](../p3-16/README.md)
