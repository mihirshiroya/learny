# Explain predictions with SHAP

Phase 5 · Project: Customer churn prediction system

## Concept

Local explanations decompose one model output into a baseline and contributions. Check additivity in the same units used by the explainer.

## Worked example

A base logit of −1 plus contributions 0.8 and 0.5 gives 0.3 before applying sigmoid. Adding those values to probabilities would be wrong.

## Try it

Explain one correct prediction and one miss. Flag features that could proxy sensitive information.

## Check your reasoning

The example’s logit 0.3 maps to about 0.574 probability. Sum contributions on the model’s explained scale first, then transform. A different background dataset can change the baseline and allocations.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Compare at least 4 models with cross-validation](../p5-23/README.md) · [Next — Save the model and demo it in Streamlit](../p5-25/README.md)
