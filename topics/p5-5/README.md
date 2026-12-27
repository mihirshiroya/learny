# Lasso, Ridge, ElasticNet

Phase 5 · Week 16: foundations

## Concept

Ridge penalizes squared coefficients. Lasso penalizes absolute magnitude and can set weights to zero. ElasticNet blends the penalties. Standardize first so units do not determine regularization.

## Worked example

Two correlated predictors may share weight under Ridge. Lasso may select one and switch choices across samples.

~~~python
from sklearn.linear_model import Ridge, Lasso, ElasticNet
for model in [Ridge(), Lasso(alpha=.1), ElasticNet(alpha=.1)]:
    model.fit([[0, 0], [1, 1], [2, 2]], [0, 1, 2])
    print(type(model).__name__, model.coef_)
~~~

## Try it

Compare coefficient paths and held-out error as regularization increases.

## Check your reasoning

As regularization grows, coefficients usually shrink overall. Ridge can keep both correlated features. Lasso can choose different representatives on different samples, so one nonzero coefficient is weak evidence of causal importance.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Bias-variance, over/underfitting](../p5-4/README.md) · [Next — KNN and Naive Bayes](../p5-6/README.md)
