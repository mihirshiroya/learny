# Conditional probability and Bayes theorem

Phase 3 · Week 12: probability and statistics

## Concept

Bayes combines a prior with the likelihood of evidence and normalizes across possible causes. Rare events can remain unlikely after a positive signal.

## Worked example

Of 1000 cases, 10 positives all trigger an alert. If 99 negatives also trigger it, only 10/109 alerts are true positives.

~~~python
prior, sensitivity, false_alarm = 0.01, 1, 0.1
hit = prior * sensitivity
posterior = hit / (hit + (1-prior)*false_alarm)
assert round(posterior, 3) == 0.092
~~~

## Try it

Double prevalence while keeping conditional rates fixed and recompute precision.

## Check your reasoning

At 2% prevalence among 1000, expect 20 true alerts and 98 false alerts. The posterior rises to 20/118, roughly 16.95%, even though sensitivity and specificity stay fixed.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Gradient descent, SGD, convexity](../p3-8/README.md) · [Next — Random variables and distributions](../p3-10/README.md)
