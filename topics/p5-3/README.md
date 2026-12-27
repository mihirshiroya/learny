# Logistic regression

Phase 5 · Week 16: foundations

## Concept

Logistic regression models log odds as a linear function. The sigmoid maps the score to a probability. A threshold converts that probability into an action.

## Worked example

A score of zero gives probability 0.5. Increasing the score by log(2) doubles the odds, giving probability 2/3.

~~~python
from math import exp, log
def sigmoid(z):
    return 1 / (1 + exp(-z))
print(sigmoid(0), sigmoid(log(2)))
~~~

## Try it

Keep predicted scores fixed and measure how two thresholds change false positives.

## Check your reasoning

Lowering a threshold can only increase or preserve both the true-positive count and false-positive count on fixed scores. Precision need not move monotonically. The ranking itself stays fixed.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Linear and polynomial regression](../p5-2/README.md) · [Next — Bias-variance, over/underfitting](../p5-4/README.md)
