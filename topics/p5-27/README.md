# I can spot data leakage in a pipeline

Phase 5 · Exit test

## Concept

Leakage often enters through feature construction, repeated entities or target-derived aggregates. Trace each column to its source event and fit time.

### Audit a suspiciously strong predictor

A churn dataset contains days_since_last_payment computed on the day the analyst exported the data. The model is intended to run three months earlier.

1. Pick one historical prediction cutoff. Recreate payment history using only events ingested by that instant.
2. Compare the recreated value with the exported one. Any later payment included in the export changes the feature improperly.
3. Rebuild all such features, retrain on the same split and quantify how much apparent performance depended on future information.

> [!WARNING]
> An accurate cross-validation implementation cannot detect a feature whose historical meaning was already lost during extraction.

## Worked example

A lifetime spend total computed after cancellation includes future behavior. Recompute it strictly before each prediction timestamp.

## Try it

Remove suspicious fields and compare with a time-respecting baseline. Explain any large drop.

## Check your reasoning

An apparent score drop after repairing leakage is often more realistic. Check when each value first became observable and compare to a baseline computed at exactly the same cutoff.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — I can choose a metric from the business cost of errors](../p5-26/README.md) · [Next — Perceptron and multilayer perceptron](../p6-1/README.md)
