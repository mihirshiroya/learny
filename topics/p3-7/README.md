# Gradient, Jacobian, Hessian

Phase 3 · Week 11: calculus and optimization

## Concept

A gradient collects derivatives of a scalar. A Jacobian stacks gradients of multiple outputs. A Hessian captures second-order curvature.

## Worked example

For x²+3y² the gradient is (2x,6y) and the Hessian diagonal is (2,6). Changes along y bend the surface more sharply.

## Try it

Compare equal steps along both axes near the minimum.

## Check your reasoning

Starting at zero, equal displacements h increase the objective by h² along x and 3h² along y. A single rate stable on x can be too large on y.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Chain rule](../p3-6/README.md) · [Next — Gradient descent, SGD, convexity](../p3-8/README.md)
