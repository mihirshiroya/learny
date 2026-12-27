# Support vector machines

Phase 5 · Week 17: supervised algorithms

## Concept

A support vector classifier trades margin width against classification errors. Kernels measure similarity in an implicit feature space.

## Worked example

With an RBF kernel, large gamma gives each point a narrow influence. Large C penalizes training violations strongly and can fit noise.

## Try it

Standardize features inside a pipeline and tune C and gamma on validation folds.

## Check your reasoning

Higher gamma shrinks the effective neighborhood. High C makes violations expensive. A narrow peak in cross-validation performance is less reassuring than a stable region across neighboring settings.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — KNN and Naive Bayes](../p5-6/README.md) · [Next — Decision trees and random forests](../p5-8/README.md)
