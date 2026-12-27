# Confusion matrix, precision, recall, F1

Phase 5 · Week 18: evaluation and features

## Concept

Precision measures how often alerts are correct. Recall measures the fraction of positives detected. F1 is their harmonic mean and ignores true negatives.

## Worked example

With 8 true positives, 2 false positives and 4 misses, precision is 0.8, recall is 2/3 and F1 is 16/22.

~~~python
tp, fp, fn = 8, 2, 4
precision = tp / (tp + fp)
recall = tp / (tp + fn)
f1 = 2 * tp / (2 * tp + fp + fn)
print(precision, recall, f1)
~~~

## Try it

Draw the confusion matrix and choose a threshold for a review team with limited capacity.

## Check your reasoning

There are 10 positive predictions and 12 actual positives. F1 is about 0.727. True negatives cannot be recovered from those three counts alone. Rank by score when daily capacity is fixed.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Gradient boosting and XGBoost](../p5-9/README.md) · [Next — ROC-AUC, PR-AUC, log loss; MAE, MSE, RMSE, R-squared](../p5-11/README.md)
