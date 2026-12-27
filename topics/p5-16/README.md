# K-means, hierarchical clustering, DBSCAN

Phase 5 · Week 19: unsupervised and more

## Concept

K-means minimizes within-cluster squared distances. Hierarchical methods merge groups according to linkage. DBSCAN expands connected dense regions and can label noise.

## Worked example

Two curved moons may defeat centroid partitions. Density clustering can recover them if the radius connects points within each arc without bridging the gap.

~~~python
from sklearn.cluster import DBSCAN
x = [[0.], [.1], [3.], [3.1], [10.]]
print(DBSCAN(eps=.2, min_samples=2).fit_predict(x))
~~~

## Try it

Standardize coordinates and sweep the radius. Count noise points and stable groups.

## Check your reasoning

Too little radius labels many samples as noise. Too much can merge distinct groups. Cluster IDs are arbitrary, so compare co-membership of pairs rather than raw label numbers across runs.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Class imbalance, SHAP explainability](../p5-15/README.md) · [Next — PCA, t-SNE, UMAP](../p5-17/README.md)
