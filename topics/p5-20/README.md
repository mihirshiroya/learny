# Time series forecasting

Phase 5 · Week 19: unsupervised and more

## Concept

Forecasting uses only information available at the prediction origin. Lag features require shifting before rolling aggregation when the current target is unknown.

## Worked example

For next Monday, last Monday is a seasonal naive baseline. A rolling mean including next Monday leaks the answer.

~~~python
import pandas as pd
sales = pd.Series([2, 4, 6, 99])
past = sales.shift(1).rolling(3).mean()
assert past.iloc[-1] == 4
~~~

## Try it

Backtest multiple forecast origins and report separate errors by horizon.

## Check your reasoning

For [2,4,6,99] the forecast for the last position using three previous observations is 4. Including 99 would turn the answer itself into a feature.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Recommendation systems](../p5-19/README.md) · [Next — Implement linear and logistic regression from scratch first](../p5-21/README.md)
