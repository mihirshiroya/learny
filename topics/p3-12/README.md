# Sampling, confidence intervals, hypothesis tests

Phase 3 · Week 12: probability and statistics

## Concept

A confidence procedure has long-run coverage under its assumptions. A p-value describes how extreme the evidence would be under the null model.

## Worked example

With independent observations, quadrupling sample size halves the standard error of the mean. Repeated readings of one person violate independence.

~~~python
import numpy as np
means = np.random.default_rng(42).normal(size=(5000, 25)).mean(axis=1)
# Known population standard deviation = 1
coverage = (abs(means) <= 1.96/5).mean()
print(coverage)
~~~

## Try it

Simulate repeated samples and count how many nominal 95% intervals contain the true mean.

## Check your reasoning

With known standard deviation one and sample size 25, use mean ± 1.96/5. About 95% of intervals should cover zero over repeated independent normal samples.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Mean, variance, covariance, correlation](../p3-11/README.md) · [Next — Maximum likelihood; entropy and cross-entropy](../p3-13/README.md)
