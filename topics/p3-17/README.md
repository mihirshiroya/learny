# Simulation that shows the central limit theorem

Phase 3 · Project: Math-from-scratch library

## Concept

For independent identically distributed samples with finite variance, standardized sample means approach a normal distribution as sample size grows.

### Separate sample size from repetition count

A simulation has two independent sizes. One controls how many draws contribute to each mean. The other controls how precisely you can see the distribution of those means.

1. Generate 5000 rows of 100 exponential draws. Each row represents one independent experiment.
2. Average each row to get 5000 means. Their standard deviation should be near 0.1 for unit-scale exponential draws.
3. Keep 5000 rows and shorten them to ten observations. The spread grows to about 0.316 even though the number of means stays fixed.

> [!WARNING]
> A normal-looking histogram of sample means does not make the raw observations normally distributed.

## Worked example

Draw repeated exponential samples of size 1, 10 and 100. The means center near one while their spread shrinks as 1/√n.

~~~python
import numpy as np
rng = np.random.default_rng(42)
for n in [1, 10, 100]:
    means = rng.exponential(size=(5000, n)).mean(axis=1)
    print(n, means.mean(), means.std())
~~~

~~~output
1 0.9837604142083434 0.985946652976109
10 1.0028523074730142 0.32131114670160404
100 0.9982481567775602 0.09967856716246011
~~~

## Try it

Compare histograms of standardized means and explain why individual observations stay skewed.

## Check your reasoning

Exponential draws keep their skew. Means have standard deviations near 1, 0.316 and 0.1. Subtract the population mean and multiply by √n before comparing standardized shapes.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Gradient descent with a loss-curve plot](../p3-16/README.md) · [Next — I can derive the gradient of mean squared error by hand](../p3-18/README.md)
