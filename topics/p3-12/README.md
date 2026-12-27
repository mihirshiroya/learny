# Sampling, confidence intervals, hypothesis tests

Phase 3 · Week 12: probability and statistics

## Concept

A confidence procedure has long-run coverage under its assumptions. A p-value describes how extreme the evidence would be under the null model.

### Design an interval experiment

Suppose a process has known standard deviation one. The sample mean changes across repeated batches even when the underlying mean is fixed. This sampling variability determines interval width.

1. For n=25 independent normal observations, the standard error is 1/5. Multiply it by 1.96 to get a margin of 0.392.
2. A mean of 0.3 gives the interval [−0.092,0.692]. Zero lies inside, so a matching two-sided 5% test would not reject a zero mean.
3. Repeat the experiment many times under a known mean and check the fraction of intervals covering it.

> [!WARNING]
> An interval containing zero does not prove an effect is absent. Inspect the range of effect sizes still compatible with the data.

## Worked example

With independent observations, quadrupling sample size halves the standard error of the mean. Repeated readings of one person violate independence.

~~~python
import numpy as np
means = np.random.default_rng(42).normal(size=(5000, 25)).mean(axis=1)
# Known population standard deviation = 1
coverage = (abs(means) <= 1.96/5).mean()
print(coverage)
~~~

~~~output
0.947
~~~

## Try it

Simulate repeated samples and count how many nominal 95% intervals contain the true mean.

## Check your reasoning

With known standard deviation one and sample size 25, use mean ± 1.96/5. About 95% of intervals should cover zero over repeated independent normal samples.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Mean, variance, covariance, correlation](../p3-11/README.md) · [Next — Maximum likelihood; entropy and cross-entropy](../p3-13/README.md)
