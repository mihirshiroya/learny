# Support vector machines

Phase 5 · Week 17: supervised algorithms

## Concept

A support vector classifier trades margin width against classification errors. Kernels measure similarity in an implicit feature space.

### Find a boundary with breathing room

Many separating lines may classify the training points correctly. A support vector machine prefers a wide margin while allowing some violations to accommodate noisy labels.

1. In one dimension put negative points at 0 and 1 and positives at 3 and 4. A boundary at 2 is equally distant from the nearest points.
2. Move the farthest point from 4 to 8. The closest opposing points remain 1 and 3, so the hard-margin boundary can stay put.
3. For curved boundaries a kernel changes the similarity measure. Tune it after scaling numeric features inside each fold.

> [!WARNING]
> Training and prediction costs for kernel models can become substantial as sample counts grow. Compare a linear baseline before choosing a nonlinear kernel.

## Worked example

With an RBF kernel, large gamma gives each point a narrow influence. Large C penalizes training violations strongly and can fit noise.

## Try it

Standardize features inside a pipeline and tune C and gamma on validation folds.

## Check your reasoning

Higher gamma shrinks the effective neighborhood. High C makes violations expensive. A narrow peak in cross-validation performance is less reassuring than a stable region across neighboring settings.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — KNN and Naive Bayes](../p5-6/README.md) · [Next — Decision trees and random forests](../p5-8/README.md)
