# scikit-learn pipelines and hyperparameter tuning

Phase 5 · Week 18: evaluation and features

## Concept

A Pipeline fits each transformation within the training portion of a split. GridSearchCV clones the entire pipeline per setting and fold to keep preprocessing isolated.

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

## Try it

Compare a baseline and tuned pipeline with an untouched outer test set.

## Check your reasoning

Three settings times five folds require fifteen candidate fits plus one default refit. Reporting only the best cross-validation score ignores selection optimism. Use the reserved test for a final estimate.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Encoding, scaling, feature selection](../p5-13/README.md) · [Next — Class imbalance, SHAP explainability](../p5-15/README.md)
