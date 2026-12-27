# Implement linear and logistic regression from scratch first

Phase 5 · Project: Customer churn prediction system

## Concept

Linear and logistic models share a weighted score. Squared error uses a linear prediction. Binary log loss with sigmoid gives a gradient proportional to probability minus label.

### Write a small optimizer without an estimator

The example uses the same input array for two different objectives. The difference comes from how the score becomes a prediction and how errors affect the loss.

1. Initialize the weight at zero. Linear predictions are zero while sigmoid predictions are one half.
2. Compute the prediction error for each row, multiply by its input and average. Subtract a small fraction of that gradient.
3. A no-intercept linear least-squares solution is 3/10 here. The separable logistic data keep rewarding larger weights even after classification is correct.

> [!WARNING]
> On perfectly separable data unregularized logistic regression may have no finite optimum. A finite training run is only one point along that trajectory.

## Worked example

At x=2, w=0 and y=1, logistic probability is 0.5 and the weight gradient is −1. A rate of 0.1 increases w to 0.1.

~~~python
import numpy as np
x = np.array([-2., -1., 1., 2.])
y = np.array([0., 0., 1., 1.])
for logistic in [False, True]:
    w = 0.
    for _ in range(100):
        z = x*w
        pred = 1/(1+np.exp(-z)) if logistic else z
        # Binary log loss or half squared error, no intercept
        w -= .1 * (x*(pred-y)).mean()
    print(logistic, w)
~~~

~~~output
False 0.2999999999999038
True 2.0130638448736438
~~~

## Try it

Write both gradients and compare with finite differences on a tiny array.

## Check your reasoning

For half squared error the residual is wx−y. For binary cross-entropy with a sigmoid it is sigmoid(wx)−y. Multiply either by x and average. Doubling ordinary squared loss doubles its gradient.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — Time series forecasting](../p5-20/README.md) · [Next — Build a full scikit-learn pipeline](../p5-22/README.md)
