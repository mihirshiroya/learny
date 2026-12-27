# Decision trees and random forests

Phase 5 · Week 17: supervised algorithms

## Concept

Trees recursively split features to reduce impurity. Random forests average trees trained with bootstrap samples and random feature subsets to reduce correlated errors.

### Calculate the value of a split

A classification tree compares candidate rules by the resulting label mixture. Gini impurity is zero for a pure group and reaches one half for two equally common classes.

1. Start with four positives and four negatives. The parent impurity is 1−0.5²−0.5²=0.5.
2. A split creates two equal groups, one with three positives and one with three negatives. Both have impurity 0.375.
3. The weighted reduction is 0.125. A forest varies the data and feature choices to keep individual trees from repeating all the same mistakes.

> [!WARNING]
> A tree can exploit high-cardinality identifiers for apparently excellent training splits. Evaluate on independent entities and remove unavailable IDs.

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

~~~output
[0.98 0.94 1.  ]
[0.98 0.94 0.98]
~~~

Small numerical differences can occur across package versions and hardware.

## Try it

Compare a depth-limited tree and forest on the same folds. Inspect spread across seeds.

## Check your reasoning

Increasing the number of trees can reduce sampling variation until correlated errors dominate. It cannot repair a systematic information leak. Compare paired scores on the same held-out rows.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Support vector machines](../p5-7/README.md) · [Next — Gradient boosting and XGBoost](../p5-9/README.md)
