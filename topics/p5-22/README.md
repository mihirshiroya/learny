# Build a full scikit-learn pipeline

Phase 5 · Project: Customer churn prediction system

## Concept

A ColumnTransformer routes numeric and categorical columns through separate preprocessing branches. A final estimator consumes their combined matrix.

## Worked example

Median-impute numeric tenure and one-hot encode contract type. Fit these inside each training fold with the churn classifier.

## Try it

Predict for an unseen contract type and a missing tenure in the same row.

## Check your reasoning

Fit imputation and one-hot mappings only on the training fold. Confirm that a row with missing tenure and a novel category reaches the estimator with finite values and the correct feature count.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Implement linear and logistic regression from scratch first](../p5-21/README.md) · [Next — Compare at least 4 models with cross-validation](../p5-23/README.md)
