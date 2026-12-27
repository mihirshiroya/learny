# Save the model and demo it in Streamlit

Phase 5 · Project: Customer churn prediction system

## Concept

Persist preprocessing and estimator together and record versions and expected input schema. Only load trusted model files because pickle-based formats can execute code.

## Worked example

A Streamlit form collects training-time fields, validates them and displays the fitted probability with its decision threshold.

## Try it

Compare the same input through the notebook and UI and check for a missing category mapping.

## Check your reasoning

A discrepancy often comes from reordered columns, mismatched dtypes or applying a transformer twice. Store the complete pipeline and include a fixed example in the release tests.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Explain predictions with SHAP](../p5-24/README.md) · [Next — I can choose a metric from the business cost of errors](../p5-26/README.md)
