# Gradient, Jacobian, Hessian

Phase 3 · Week 11: calculus and optimization

## Concept

A gradient collects derivatives of a scalar. A Jacobian stacks gradients of multiple outputs. A Hessian captures second-order curvature.

### Distinguish slope from curvature

A two-output model maps (x,y) to (x+y,xy). The Jacobian tells you how each prediction responds to each feature. A scalar loss on these predictions has its own gradient.

1. At (2,3) the first output has derivatives (1,1) and the second has derivatives (3,2). Stack those rows.
2. For a small change (0.1,0), matrix multiplication predicts changes (0.1,0.3). Direct evaluation gives exactly those values here.
3. For scalar loss x²+3y², differentiate the gradient again to obtain the Hessian. Its unequal diagonal entries describe different curvature along each axis.

> [!WARNING]
> Always label Jacobian axes. Reversing the input and output convention can silently transpose a square matrix.

## Worked example

For x²+3y² the gradient is (2x,6y) and the Hessian diagonal is (2,6). Changes along y bend the surface more sharply.

## Try it

Compare equal steps along both axes near the minimum.

## Check your reasoning

Starting at zero, equal displacements h increase the objective by h² along x and 3h² along y. A single rate stable on x can be too large on y.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Chain rule](../p3-6/README.md) · [Next — Gradient descent, SGD, convexity](../p3-8/README.md)
