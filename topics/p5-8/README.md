# Decision trees and random forests

Phase 5 · Week 17: supervised algorithms

## Concept

Trees recursively split features to reduce impurity. Random forests average trees trained with bootstrap samples and random feature subsets to reduce correlated errors.

## Worked example

A single tree may depend on one noisy split. A forest averages its prediction with other trees that saw different samples.

~~~python
from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import cross_val_score
x, y = load_iris(return_X_y=True)
for clf in [DecisionTreeClassifier(random_state=1), RandomForestClassifier(random_state=1)]:
    print(cross_val_score(clf, x, y, cv=3))
~~~

## Try it

Compare a depth-limited tree and forest on the same folds. Inspect spread across seeds.

## Check your reasoning

Increasing the number of trees can reduce sampling variation until correlated errors dominate. It cannot repair a systematic information leak. Compare paired scores on the same held-out rows.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Support vector machines](../p5-7/README.md) · [Next — Gradient boosting and XGBoost](../p5-9/README.md)
