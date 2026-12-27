# Recommendation systems

Phase 5 · Week 19: unsupervised and more

## Concept

Collaborative filtering exploits user-item interactions. Content approaches compare item attributes and help with new items. Unobserved interactions may simply reflect lack of exposure.

### Evaluate recommendations at the point of use

A product list has limited space. Evaluation should ask whether relevant unseen items appeared within that space at the time the recommendation was made.

1. Build history using interactions before a cutoff and remove items already consumed when repeat consumption is inappropriate.
2. Suppose future relevant items are A,C,F. A top-five list of A,B,C,D,E contains two hits. Precision is 2/5 and recall is 2/3.
3. Compare the same users with a popularity list built using only earlier interactions. Score new users separately.

> [!WARNING]
> Randomly splitting individual clicks can train on events later than the recommendation. It can also give a false impression of cold-start performance.

## Worked example

Recommend unseen titles from similar readers and compare with a popularity baseline using later purchases.

## Try it

Calculate recall at five per user and report new-user performance separately.

## Check your reasoning

If three future items are relevant and two appear in the first five recommendations, recall at five is 2/3. Decide how to handle users with no observed future positives before aggregating.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Anomaly detection](../p5-18/README.md) · [Next — Time series forecasting](../p5-20/README.md)
