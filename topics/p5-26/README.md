# I can choose a metric from the business cost of errors

Phase 5 · Exit test

## Concept

Expected cost combines error counts with their consequences. The best threshold depends on calibration, prevalence and intervention capacity.

## Worked example

At 20 per missed churn and 3 per unnecessary offer, 5 misses and 12 false alerts cost 136. Compare thresholds on validation data.

## Try it

Double the miss cost and explain whether more interventions become worthwhile.

## Check your reasoning

At unchanged predictions the cost becomes 5×40+12×3=236. With calibrated probabilities and only false-positive and false-negative costs, the optimal positive threshold falls from 3/23 to 3/43.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Save the model and demo it in Streamlit](../p5-25/README.md) · [Next — I can spot data leakage in a pipeline](../p5-27/README.md)
