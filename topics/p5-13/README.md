# Encoding, scaling, feature selection

Phase 5 · Week 18: evaluation and features

## Concept

Encoding maps categories to numeric columns. Scaling learns location and spread. Supervised feature selection must use only training labels inside each fold.

## Worked example

OneHotEncoder with handle_unknown="ignore" produces zeros for an unseen category. That may be ambiguous if a reference column was dropped.

## Try it

Introduce a category appearing only at test time and verify the pipeline still predicts.

## Check your reasoning

Check that all transformed matrices have identical column order. With an unknown category and no dropped reference, the category block becomes all zeros. Monitor how often this occurs in production.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — K-fold, leave-one-out, time-based validation](../p5-12/README.md) · [Next — scikit-learn pipelines and hyperparameter tuning](../p5-14/README.md)
