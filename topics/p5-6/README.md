# KNN and Naive Bayes

Phase 5 · Week 17: supervised algorithms

## Concept

KNN votes among nearby training examples. Naive Bayes combines class priors and conditionally independent feature likelihoods. Its independence assumption is often approximate.

## Worked example

A distance in dollars can dominate a distance in years. In text, correlated words can make Bayesian predictions overly confident.

## Try it

Compare scaled and unscaled neighbor models and inspect probability calibration on a text baseline.

## Check your reasoning

Scaling changes neighbor distances and can change the nearest class. For probabilistic predictions compare calibration curves or log loss alongside accuracy. A confident mistake can be costly even when labels mostly agree.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Lasso, Ridge, ElasticNet](../p5-5/README.md) · [Next — Support vector machines](../p5-7/README.md)
