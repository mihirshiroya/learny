# Class imbalance, SHAP explainability

Phase 5 · Week 18: evaluation and features

## Concept

Rare classes make accuracy misleading. Class weights alter the optimization objective. SHAP attributes a model output relative to a reference distribution and depends on the output scale.

### Study an imbalanced decision

In a batch of 10000 transactions only 100 are fraudulent. A model that labels every transaction legitimate commits few errors in absolute terms but finds none of the cases you care about.

1. A second model finds 70 fraudulent payments and flags 130 legitimate ones. Its recall is 70% and precision is 35%.
2. It makes 160 errors, more than the always-negative model. Compare the cost of 30 misses and 130 investigations against 100 missed cases.
3. Use local feature attributions to investigate the false alerts and inspect whether the same signals recur across groups.

> [!WARNING]
> Oversampling before splitting copies information into evaluation rows. Resample only the training partition or use weights within the estimator.

## Worked example

At 1% prevalence, predicting negative always achieves 99% accuracy and zero recall. A positive SHAP value describes model behavior, without proving causation.

## Try it

Check minority recall and compare attributions for two different reference samples.

## Check your reasoning

Weighting changes the costs seen during fitting. It can shift calibration even when ranking improves. Recheck probability quality on data with realistic prevalence before choosing a cost-sensitive threshold.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — scikit-learn pipelines and hyperparameter tuning](../p5-14/README.md) · [Next — K-means, hierarchical clustering, DBSCAN](../p5-16/README.md)
