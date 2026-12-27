# Bias-variance, over/underfitting

Phase 5 · Week 16: foundations

## Concept

High bias produces systematic errors even on training data. High variance makes fitted behavior sensitive to small changes in the sample.

## Worked example

A deep tree can memorize training rows while missing new cases. A stump can miss interactions in both sets.

## Try it

Plot training and validation error against depth across several splits.

## Check your reasoning

If training error falls and validation error rises, extra depth is fitting sample-specific details. If both remain high, inspect features and label quality as well as model capacity.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Logistic regression](../p5-3/README.md) · [Next — Lasso, Ridge, ElasticNet](../p5-5/README.md)
