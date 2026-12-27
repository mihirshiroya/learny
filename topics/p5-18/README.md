# Anomaly detection

Phase 5 · Week 19: unsupervised and more

## Concept

An anomaly score ranks unusual observations relative to a reference. Isolation Forest uses short random partition paths as evidence of isolation.

### Why isolation depth signals unusual data

Isolation Forest repeatedly chooses a feature and a random split within its range. A point far from the rest can be separated in very few such decisions.

1. Take values 0,1,2,3,99. Every split strictly between 3 and 99 isolates the last observation immediately.
2. A central value such as 1 generally needs additional splits to separate it from nearby values.
3. Average across many random trees. The sample compares scores for a dense-region point and the distant point.

> [!WARNING]
> A low score describes unusual structure relative to training data. Check for data-entry errors, legitimate rare cases and changes in collection before intervening.

## Worked example

A high transaction can be routine for a business and unusual for an individual. Compare with a relevant peer group.

~~~python
from sklearn.ensemble import IsolationForest
model = IsolationForest(random_state=0).fit([[0], [1], [2], [3], [99]])
print(model.score_samples([[1], [99]]))  # Lower means more isolated
~~~

~~~output
[-0.36213676 -0.72707921]
~~~

Small numerical differences can occur across package versions and hardware.

## Try it

Set a daily investigation budget and measure confirmed issues among the top-ranked records.

## Check your reasoning

Measure precision among the reviewed top k and independently audit a sample below the cutoff. Reviewing only flagged cases gives almost no evidence about false negatives.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — PCA, t-SNE, UMAP](../p5-17/README.md) · [Next — Recommendation systems](../p5-19/README.md)
