# Mean, variance, covariance, correlation

Phase 3 · Week 12: probability and statistics

## Concept

Variance averages squared deviations. Covariance measures joint movement and correlation divides by both standard deviations. Constant columns have undefined correlation.

### Track which deviations have the same sign

Covariance depends on paired observations. Subtract each variable’s mean before multiplying so that you compare above-average and below-average movements.

1. For x=(1,2,3) and y=(2,4,6), centered vectors are (−1,0,1) and (−2,0,2).
2. Their dot product is 4. Dividing by n−1 gives sample covariance 2.
3. Sample deviations are 1 and 2. Normalizing the covariance by their product gives correlation 1 even though the scales differ.

> [!WARNING]
> A curved relationship can have zero linear correlation. Plot the paired data before concluding the variables are unrelated.

## Worked example

If y=2x+5 for varying x, correlation is 1 despite different means and scales. This alone establishes no causal mechanism.

~~~python
import numpy as np
x = np.arange(10.)
print(np.cov(x, 2*x+5))
assert np.isclose(np.corrcoef(x, 2*x+5)[0, 1], 1)
~~~

~~~output
[[ 9.16666667 18.33333333]
 [18.33333333 36.66666667]]
~~~

## Try it

Add an extreme point and compare the mean, median and correlation.

## Check your reasoning

A distant point can shift the mean substantially while leaving the median nearly unchanged. Correlation may rise or fall depending on whether the point reinforces the existing direction.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Random variables and distributions](../p3-10/README.md) · [Next — Sampling, confidence intervals, hypothesis tests](../p3-12/README.md)
