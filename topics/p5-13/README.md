# Encoding, scaling, feature selection

Phase 5 · Week 18: evaluation and features

## Concept

Encoding maps categories to numeric columns. Scaling learns location and spread. Supervised feature selection must use only training labels inside each fold.

### Fit transformations without looking ahead

Consider training ages 20 and 40 with a held-out age of 80. A scaler should describe what the model has already observed.

1. The training mean is 30 and the population standard deviation is 10. Training values map to −1 and 1.
2. Apply the same transformation to 80. The resulting value 5 is unusual but mathematically valid.
3. Including the held-out example while learning the mean would move it to 46.67. The training representation would now reveal future data.

> [!WARNING]
> Selecting columns by correlation with the target before validation is another form of leakage. Learn the selection separately in each fold.

## Worked example

OneHotEncoder with handle_unknown="ignore" produces zeros for an unseen category. That may be ambiguous if a reference column was dropped.

## Try it

Introduce a category appearing only at test time and verify the pipeline still predicts.

## Check your reasoning

Check that all transformed matrices have identical column order. With an unknown category and no dropped reference, the category block becomes all zeros. Monitor how often this occurs in production.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — K-fold, leave-one-out, time-based validation](../p5-12/README.md) · [Next — scikit-learn pipelines and hyperparameter tuning](../p5-14/README.md)
