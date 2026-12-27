# Logistic regression

Phase 5 · Week 16: foundations

## Concept

Logistic regression models log odds as a linear function. The sigmoid maps the score to a probability. A threshold converts that probability into an action.

### From a weighted sum to a probability

Suppose a subscription model assigns a score of −2 plus 0.5 for each unresolved ticket. A score can be any real number. Applying the sigmoid produces a value between zero and one.

1. Two tickets give a score of −1 and a probability near 0.269. Four give zero and a probability of 0.5.
2. Six tickets give a score of 1 and a probability near 0.731. Each ticket multiplies the odds by exp(0.5).
3. A policy with threshold 0.7 contacts only the last of those three customers. Lowering it to 0.4 includes the second as well.

> [!WARNING]
> A probability estimate needs calibration checks on representative data. The sigmoid guarantees range, not accuracy of the probabilities.

## Worked example

~~~math
z=w^Tx+b,\qquad P(y=1\mid x)=\frac{1}{1+e^{-z}}
~~~

A score of zero gives probability 0.5. Increasing the score by log(2) doubles the odds, giving probability 2/3.

~~~python
from math import exp, log
def sigmoid(z):
    return 1 / (1 + exp(-z))
print(sigmoid(0), sigmoid(log(2)))
~~~

~~~output
0.5 0.6666666666666666
~~~

## Try it

Keep predicted scores fixed and measure how two thresholds change false positives.

## Check your reasoning

Lowering a threshold can only increase or preserve both the true-positive count and false-positive count on fixed scores. Precision need not move monotonically. The ranking itself stays fixed.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Linear and polynomial regression](../p5-2/README.md) · [Next — Bias-variance, over/underfitting](../p5-4/README.md)
