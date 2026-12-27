# K-fold, leave-one-out, time-based validation

Phase 5 · Week 18: evaluation and features

## Concept

K-fold rotates validation partitions. Leave-one-out trains once per row and can be expensive. Forward validation always trains on earlier data than it evaluates.

### Choose the unit of resampling

Each validation split should simulate an actual prediction event. Random folds suit exchangeable examples. Future observations and repeated entities usually require extra constraints.

1. With ten independent rows, five-fold validation trains on eight and validates on two at a time.
2. Leave-one-out instead performs ten training runs with nine rows each. The fitted datasets overlap strongly.
3. For sixteen chronological rows, the sample code grows the training prefix and leaves one row unused before each four-row evaluation block.

> [!WARNING]
> Do not average fold scores blindly when folds have very different sizes. Decide whether you want equal influence per row, per period or per group.

## Worked example

For monthly demand, train January through March and validate April, then extend training through April and validate May.

~~~python
from sklearn.model_selection import TimeSeriesSplit
for train, valid in TimeSeriesSplit(n_splits=3, gap=1).split(range(16)):
    assert max(train) + 1 < min(valid)
    print(train, valid)
~~~

~~~output
[0 1 2] [4 5 6 7]
[0 1 2 3 4 5 6] [ 8  9 10 11]
[ 0  1  2  3  4  5  6  7  8  9 10] [12 13 14 15]
~~~

## Try it

Add a gap for delayed labels and compare with a shuffled split.

## Check your reasoning

Every validation timestamp should follow all training observations and their label-availability times. If outcomes arrive seven days late, the newest training example must already have a complete label by the cutoff.

## Further reading

[Machine Learning Specialization (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)

[All topics](../../README.md) · [Previous — ROC-AUC, PR-AUC, log loss; MAE, MSE, RMSE, R-squared](../p5-11/README.md) · [Next — Encoding, scaling, feature selection](../p5-13/README.md)
