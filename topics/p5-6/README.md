# KNN and Naive Bayes

Phase 5 · Week 17: supervised algorithms

## Concept

KNN votes among nearby training examples. Naive Bayes combines class priors and conditionally independent feature likelihoods. Its independence assumption is often approximate.

### Compare local voting and evidence accumulation

Suppose a new message must be classified as billing or support. A neighbor classifier compares the representation with past messages, while a Bayesian classifier uses estimates learned from each class.

1. If three nearest examples are billing, support and billing, majority voting predicts billing. A different distance metric may change the neighbors.
2. For Naive Bayes multiply a class prior by class-specific word probabilities, or add their logarithms for numerical stability.
3. Estimate these quantities on the training set. Add smoothing so a previously unseen word in a class does not erase all other evidence.

> [!WARNING]
> Text length, class frequencies and correlated tokens can distort these methods differently. Review disagreement cases rather than relying on a single aggregate score.

## Worked example

A distance in dollars can dominate a distance in years. In text, correlated words can make Bayesian predictions overly confident.

## Try it

Compare scaled and unscaled neighbor models and inspect probability calibration on a text baseline.

## Check your reasoning

Scaling changes neighbor distances and can change the nearest class. For probabilistic predictions compare calibration curves or log loss alongside accuracy. A confident mistake can be costly even when labels mostly agree.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Lasso, Ridge, ElasticNet](../p5-5/README.md) · [Next — Support vector machines](../p5-7/README.md)
