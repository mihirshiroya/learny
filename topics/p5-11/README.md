# ROC-AUC, PR-AUC, log loss; MAE, MSE, RMSE, R-squared

Phase 5 · Week 18: evaluation and features

## Concept

ROC-AUC evaluates ranking across classes. Precision-recall area emphasizes retrieved positives. Log loss evaluates assigned probabilities. MAE uses absolute errors and MSE squares them. RMSE restores units. R² compares against a mean baseline.

### Select a metric before comparing models

A risk ranking, an estimated probability and a numeric prediction require different evaluations. Decide which downstream action the user takes.

1. For ranking, compare positive-negative ordering with ROC-AUC and inspect precision at the operational review depth. On rare events inspect the precision-recall curve.
2. For probability forecasts compare log loss. Assigning near certainty to the wrong outcome incurs a large penalty.
3. For durations, MAE describes average absolute deviation and RMSE emphasizes large misses. Both can be reported in minutes.

> [!WARNING]
> A high ranking score does not imply a calibrated probability. A model can order every case correctly and systematically overstate individual risks.

## Worked example

Errors 0 and 4 give MAE 2, MSE 8 and RMSE about 2.83. Negative test R² means the test-mean reference has lower squared error.

~~~python
import numpy as np
errors = np.array([0., 4.])
print(abs(errors).mean(), (errors**2).mean(), np.sqrt((errors**2).mean()))
~~~

~~~output
2.0 8.0 2.8284271247461903
~~~

## Try it

Rescale predictions without changing their order. Compare ranking metrics and log loss.

## Check your reasoning

A strictly increasing transform without ties preserves ROC ranking and the precision-recall curve. It changes probabilities and therefore can change log loss. A scoring rule and a ranking measure answer different questions.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Confusion matrix, precision, recall, F1](../p5-10/README.md) · [Next — K-fold, leave-one-out, time-based validation](../p5-12/README.md)
