# scikit-learn pipelines and hyperparameter tuning

Phase 5 · Week 18: evaluation and features

## Concept

A Pipeline fits each transformation within the training portion of a split. GridSearchCV clones the entire pipeline per setting and fold to keep preprocessing isolated.

### Understand what GridSearchCV fits

A scikit-learn pipeline behaves like one estimator. Its fit method learns every transformation from the current training subset before fitting the classifier.

1. Hold back a final stratified test set. Create a StandardScaler step followed by logistic regression.
2. GridSearchCV clones both steps for each fold and C value. Double underscores identify the estimator and its parameter.
3. The best setting is refitted on the development split. Calling score on the held-out rows transforms them with the fitted scaler and measures accuracy.

> [!WARNING]
> The lab uses a bundled dataset for mechanics. A high score on it cannot establish safety or clinical usefulness on a new population.

## Worked example

A step named model exposes its C setting as model__C. Three settings across five folds require fifteen fits before optional refitting.

~~~python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
x, y = load_breast_cancer(return_X_y=True)
a,b,c,d = train_test_split(x, y, stratify=y, random_state=42)
pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression(max_iter=500))])
search = GridSearchCV(pipe, {"model__C": [.01, .1, 1]}, cv=5, scoring="accuracy")
search.fit(a, c)
print(search.best_params_, search.score(b, d))
~~~

~~~output
{'model__C': 0.1} 0.9790209790209791
~~~

Small numerical differences can occur across package versions and hardware.

## Try it

Compare a baseline and tuned pipeline with an untouched outer test set.

## Check your reasoning

Three settings times five folds require fifteen candidate fits plus one default refit. Reporting only the best cross-validation score ignores selection optimism. Use the reserved test for a final estimate.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Encoding, scaling, feature selection](../p5-13/README.md) · [Next — Class imbalance, SHAP explainability](../p5-15/README.md)
