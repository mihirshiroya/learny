# Gradient boosting and XGBoost

Phase 5 · Week 17: supervised algorithms

## Concept

Boosting adds weak learners sequentially to reduce the current loss. XGBoost uses gradient information and regularization to score candidate splits.

## Worked example

For squared error with target 10 and prediction 6, the residual is 4. A perfect residual update at rate 0.1 moves the prediction to 6.4.

## Try it

Tune learning rate together with tree count and reserve validation rows for early stopping.

## Check your reasoning

The next prediction is 6.4 and the new residual is 3.6. Smaller rates usually need more rounds. Stop using validation history and leave the final test untouched.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Decision trees and random forests](../p5-8/README.md) · [Next — Confusion matrix, precision, recall, F1](../p5-10/README.md)
