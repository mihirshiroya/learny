# Simulation that shows the central limit theorem

Phase 3 · Project: Math-from-scratch library

## Concept

For independent identically distributed samples with finite variance, standardized sample means approach a normal distribution as sample size grows.

## Worked example

Draw repeated exponential samples of size 1, 10 and 100. The means center near one while their spread shrinks as 1/√n.

~~~python
import numpy as np
rng = np.random.default_rng(42)
for n in [1, 10, 100]:
    means = rng.exponential(size=(5000, n)).mean(axis=1)
    print(n, means.mean(), means.std())
~~~

## Try it

Compare histograms of standardized means and explain why individual observations stay skewed.

## Check your reasoning

Exponential draws keep their skew. Means have standard deviations near 1, 0.316 and 0.1. Subtract the population mean and multiply by √n before comparing standardized shapes.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Gradient descent with a loss-curve plot](../p3-16/README.md) · [Next — I can derive the gradient of mean squared error by hand](../p3-18/README.md)
