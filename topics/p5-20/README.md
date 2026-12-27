# Time series forecasting

Phase 5 · Week 19: unsupervised and more

## Concept

Forecasting uses only information available at the prediction origin. Lag features require shifting before rolling aggregation when the current target is unknown.

### Construct features from the past

The timestamp of a row does not guarantee that every value in it was available when a prediction had to be made. Build features by simulating a cutoff.

1. At day four, the observed values are 2,4,6. A three-day mean forecast uses those observations and returns 4.
2. Shifting the series by one puts yesterday’s observation on today’s row. Rolling then aggregates only previously observed values.
3. A three-day forecast from the same origin cannot use the true values from days four and five. Use separate horizon models or recursive predictions.

> [!WARNING]
> Backtests that feed actual intermediate values to a recursive forecast estimate an easier task than deployment.

## Worked example

For next Monday, last Monday is a seasonal naive baseline. A rolling mean including next Monday leaks the answer.

~~~python
import pandas as pd
sales = pd.Series([2, 4, 6, 99])
past = sales.shift(1).rolling(3).mean()
assert past.iloc[-1] == 4
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Backtest multiple forecast origins and report separate errors by horizon.

## Check your reasoning

For [2,4,6,99] the forecast for the last position using three previous observations is 4. Including 99 would turn the answer itself into a feature.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Recommendation systems](../p5-19/README.md) · [Next — Implement linear and logistic regression from scratch first](../p5-21/README.md)
