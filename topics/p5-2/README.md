# Linear and polynomial regression

Phase 5 · Week 16: foundations

## Concept

Linear regression minimizes squared residuals for a weighted sum of features. Polynomial regression expands inputs into powers while remaining linear in the coefficients.

## Worked example

A quadratic term lets demand rise then fall with temperature. High powers can produce unstable predictions outside observed temperatures.

~~~python
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline
model = make_pipeline(PolynomialFeatures(2), LinearRegression())
model.fit([[0], [1], [2], [3]], [0, 1, 4, 9])
print(model.predict([[4]]))
~~~

## Try it

Fit degrees one and three. Plot training range and extrapolated values separately.

## Check your reasoning

Compare the two curves beyond the observed interval. Higher-degree terms eventually dominate even if training error drops. Avoid interpreting an extrapolated turning point as an established effect.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — ML workflow, train / validation / test split](../p5-1/README.md) · [Next — Logistic regression](../p5-3/README.md)
