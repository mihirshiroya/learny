# Compare at least 4 models with cross-validation

Phase 5 · Project: Customer churn prediction system

## Concept

Fair comparison uses identical folds, feature availability and metric definitions. Different model families may need different preprocessing.

### Read paired fold results

A model that wins on average may lose on the periods or populations that matter most. Store every fold result alongside the split identity.

1. Suppose model A scores 0.70,0.72,0.73 and B scores 0.71,0.71,0.82. The paired differences are 0.01,−0.01,0.09.
2. The mean gain of 0.03 comes mostly from one split. Check that split for shifted class frequencies, duplicates or unusual customer groups.
3. Run the same protocol for all four candidates. Include prediction cost and calibration when selecting the model to test.

> [!WARNING]
> Selecting the winner and reporting the same winning folds overstates confidence. Preserve an untouched final test or use nested validation.

## Worked example

Compare a prior dummy classifier, logistic regression, forest and gradient boosting. Record paired fold scores and training time.

## Try it

Explain whether an observed improvement is consistent across folds or driven by one split.

## Check your reasoning

Inspect fold-by-fold differences. A small mean gain driven by one anomalous fold deserves investigation. Report runtime and memory as well as predictive performance if the incremental gain is small.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Build a full scikit-learn pipeline](../p5-22/README.md) · [Next — Explain predictions with SHAP](../p5-24/README.md)
