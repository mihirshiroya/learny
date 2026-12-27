# Gradient descent with a loss-curve plot

Phase 3 · Project: Math-from-scratch library

## Concept

A loss history reveals whether updates improve the objective. Evaluate the same objective at comparable points in every run.

### Interpret the axes of a learning curve

A loss plot is an experiment about the optimizer. Measure loss at the same point in every update and separate noise in minibatches from the full training objective.

1. Initialize all runs with the same parameter vector and record the starting loss at step zero.
2. For each learning rate save the full objective after each update. Compare curves on the same axes.
3. If one run explodes, inspect the first few gradients before changing the model. A log scale can make gradual convergence visible for strictly positive losses.

> [!WARNING]
> A curve that reports the best value so far hides divergence. Keep the original time series available.

## Worked example

Plot iteration versus full-data loss for three learning rates from identical starting weights. Mark the smallest loss.

## Try it

Explain whether changing feature scale changes the stable learning-rate range.

## Check your reasoning

Scaling one feature changes the curvature along its weight coordinate. Recheck the step size or standardize features. Compare losses at the same iteration and on the same examples.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — PCA using eigen decomposition](../p3-15/README.md) · [Next — Simulation that shows the central limit theorem](../p3-17/README.md)
