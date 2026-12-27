# Random variables and distributions

Phase 3 · Week 12: probability and statistics

## Concept

A random variable assigns numbers to outcomes. Bernoulli represents a single binary trial and binomial counts successes across independent trials with a shared probability.

## Worked example

Ten independent trials with success probability 0.3 have expected count 3 and variance 2.1.

~~~python
import numpy as np
counts = np.random.default_rng(0).binomial(10, .3, 10000)
print(counts.mean(), counts.var())
~~~

## Try it

Simulate 10000 counts with a fixed seed and compare the empirical mean.

## Check your reasoning

A binomial count has mean np and variance np(1−p). Repeated finite simulations fluctuate around those values. Identical seeds reproduce the same simulated draws for a fixed generator version.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Conditional probability and Bayes theorem](../p3-9/README.md) · [Next — Mean, variance, covariance, correlation](../p3-11/README.md)
