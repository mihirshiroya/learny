# Logging, monitoring, data drift

Phase 9 · Week 31: operations

## Concept

Input drift is a change in observed features. Concept drift changes the relationship between features and outcomes. Performance monitoring needs labels where available.

### Investigate a distribution shift

A loan service sees missing income values rise from 2% to 18%. Outcomes will take several months to arrive.

1. Compare request counts and missing rates by channel. If only mobile changes, inspect its latest form and field mapping.
2. Track the prediction distribution for affected records and compare it with a seasonally similar reference window.
3. After labels arrive, measure error and calibration by channel. Repair the input contract first if an upstream change caused the shift.

> [!WARNING]
> A distribution change is evidence to investigate. It cannot alone establish lower predictive accuracy or justify automatic retraining.

## Worked example

An increasing missing-age rate may indicate a client bug. Stable input histograms cannot rule out a changed churn relationship.

~~~python
def missing_rate(rows):
    return sum(x is None for x in rows) / len(rows)
baseline = missing_rate([1, 3, 4, 5])
current = missing_rate([None, 4, None, 2])
assert current - baseline > .1
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Log aggregate null rates and delayed accuracy by version. Define a threshold and investigation owner.

## Check your reasoning

A change in missingness may precede a measured accuracy drop because labels arrive later. Segment by client version and verify schema changes before retraining the model.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Cloud deployment basics](../p9-5/README.md) · [Next — Cost, latency and scaling](../p9-7/README.md)
