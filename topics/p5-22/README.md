# Build a full scikit-learn pipeline

Phase 5 · Project: Customer churn prediction system

## Concept

A ColumnTransformer routes numeric and categorical columns through separate preprocessing branches. A final estimator consumes their combined matrix.

### Route columns through separate branches

A churn table mixes numeric values, categories and labels. A single global scaler cannot meaningfully process all three together.

1. Remove the target and set aside test customers. Send tenure and spending to a numeric imputer followed by scaling.
2. Send contract type through an imputer and one-hot encoder. Let ColumnTransformer concatenate both outputs in a fixed order.
3. Fit the full pipeline on development data. Inspect transformed feature names and confirm that the UI supplies the original raw columns.

> [!WARNING]
> A pipeline does not repair a feature computed using the target before the data entered the pipeline. Audit upstream joins.

## Worked example

~~~python
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

rows = pd.DataFrame({
    "tenure": [2, 3, 15, 50, 18, 40],
    "contract": ["monthly", "monthly", "annual", "annual", "monthly", "annual"],
})
features = ColumnTransformer([
    ("numbers", make_pipeline(SimpleImputer(strategy="median"),
                              StandardScaler()), ["tenure"]),
    ("categories", OneHotEncoder(handle_unknown="ignore"), ["contract"]),
])
model = make_pipeline(features, LogisticRegression())
model.fit(rows, [1, 1, 0, 0, 1, 0])
new = pd.DataFrame({"tenure": [float("nan")], "contract": ["trial"]})
probs = model.predict_proba(new)[0]
assert abs(probs.sum() - 1) < 1e-8
print(model.classes_, probs.round(3))
~~~

The two probabilities sum to one. The six rows exercise the missing-value and unknown-category paths. They are far too few to assess model quality.

Median-impute numeric tenure and one-hot encode contract type. Fit these inside each training fold with the churn classifier.

## Try it

Predict for an unseen contract type and a missing tenure in the same row.

## Check your reasoning

Fit imputation and one-hot mappings only on the training fold. Confirm that a row with missing tenure and a novel category reaches the estimator with finite values and the correct feature count.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Implement linear and logistic regression from scratch first](../p5-21/README.md) · [Next — Compare at least 4 models with cross-validation](../p5-23/README.md)
