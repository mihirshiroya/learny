# Mean, variance, covariance, correlation

Phase 3 · Week 12: probability and statistics

## Concept

Variance averages squared deviations. Covariance measures joint movement and correlation divides by both standard deviations. Constant columns have undefined correlation.

## Worked example

If y=2x+5 for varying x, correlation is 1 despite different means and scales. This alone establishes no causal mechanism.

~~~python
import numpy as np
x = np.arange(10.)
print(np.cov(x, 2*x+5))
assert np.isclose(np.corrcoef(x, 2*x+5)[0, 1], 1)
~~~

## Try it

Add an extreme point and compare the mean, median and correlation.

## Check your reasoning

A distant point can shift the mean substantially while leaving the median nearly unchanged. Correlation may rise or fall depending on whether the point reinforces the existing direction.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Random variables and distributions](../p3-10/README.md) · [Next — Sampling, confidence intervals, hypothesis tests](../p3-12/README.md)
