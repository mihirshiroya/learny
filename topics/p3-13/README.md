# Maximum likelihood; entropy and cross-entropy

Phase 3 · Week 12: probability and statistics

## Concept

Maximum likelihood chooses parameters that make observed data probable. Cross-entropy averages negative log probability assigned to targets. Entropy uses the true distribution itself.

## Worked example

A correct class given 0.9 probability costs about 0.105 nats. Giving it 0.1 costs about 2.303, so confident mistakes dominate.

~~~python
from math import log
for p in [.9, .1]:
    print(round(-log(p), 3))
~~~

## Try it

Compute both with math.log and discuss how to handle zero probabilities.

## Check your reasoning

The losses differ by log(9), about 2.197 nats. Zero probability for the realized class gives infinite loss mathematically. Compute log-softmax from logits for numerical stability.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Sampling, confidence intervals, hypothesis tests](../p3-12/README.md) · [Next — Matrix operations with tests against NumPy](../p3-14/README.md)
