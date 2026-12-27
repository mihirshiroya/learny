# PCA, t-SNE, UMAP

Phase 5 · Week 19: unsupervised and more

## Concept

PCA preserves high-variance linear directions. t-SNE and UMAP emphasize neighborhood structure. Distances between separated islands on a plot can be misleading.

## Worked example

Two seeds may rotate a projection or change apparent gaps while preserving similar nearest neighbors.

## Try it

Measure neighbor overlap with the original vectors and compare multiple seeds before interpreting clusters.

## Check your reasoning

For each sample, divide the intersection of its original and projected k-neighbor sets by k. Report the mean and inspect low-overlap points. A compelling two-dimensional plot alone cannot validate separation.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — K-means, hierarchical clustering, DBSCAN](../p5-16/README.md) · [Next — Anomaly detection](../p5-18/README.md)
