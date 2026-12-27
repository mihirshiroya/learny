# Maximum likelihood; entropy and cross-entropy

Phase 3 · Week 12: probability and statistics

## Concept

Maximum likelihood chooses parameters that make observed data probable. Cross-entropy averages negative log probability assigned to targets. Entropy uses the true distribution itself.

### From likelihood to a training loss

A model predicts probabilities for the correct outcomes of independent observations. Their product is the likelihood. A logarithm turns that product into a sum that is easier to optimize.

1. Two observations receive correct-class probabilities 0.8 and 0.5. Their joint probability is 0.4.
2. Negative log likelihood is −log(0.4), approximately 0.916. Dividing by two gives mean cross-entropy of about 0.458.
3. Compare against two predictions of 0.6. Although neither is extremely wrong, their product is only 0.36, giving a higher loss.

> [!WARNING]
> Apply the logarithm to the probability of the actual outcome. A negative binary example contributes −log(1−p) when p denotes the positive probability.

## Worked example

A correct class given 0.9 probability costs about 0.105 nats. Giving it 0.1 costs about 2.303, so confident mistakes dominate.

~~~python
from math import log
for p in [.9, .1]:
    print(round(-log(p), 3))
~~~

~~~output
0.105
2.303
~~~

## Try it

Compute both with math.log and discuss how to handle zero probabilities.

## Check your reasoning

The losses differ by log(9), about 2.197 nats. Zero probability for the realized class gives infinite loss mathematically. Compute log-softmax from logits for numerical stability.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Sampling, confidence intervals, hypothesis tests](../p3-12/README.md) · [Next — Matrix operations with tests against NumPy](../p3-14/README.md)
