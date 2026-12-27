# ML workflow, train / validation / test split

Phase 5 · Week 16: foundations

## Concept

Training estimates parameters, validation selects settings and a held-out test estimates final generalization. Split by the unit that must generalize.

## Worked example

With several visits per patient, random row splitting lets the same person appear on both sides. Group by patient for new-patient claims.

~~~python
from sklearn.model_selection import GroupShuffleSplit
groups = [1, 1, 2, 3, 3, 4]
split = GroupShuffleSplit(n_splits=1, test_size=.25, random_state=7)
train, test = next(split.split(groups, groups=groups))
assert {groups[i] for i in train}.isdisjoint(groups[i] for i in test)
~~~

## Try it

Create a split manifest and assert disjoint groups before fitting any transforms.

## Check your reasoning

Check that no patient ID crosses partitions. If you predict future visits for existing patients, a chronological split may match deployment better. Document which generalization claim the split supports.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — I can clean an unfamiliar dataset and defend each decision](../p4-16/README.md) · [Next — Linear and polynomial regression](../p5-2/README.md)
