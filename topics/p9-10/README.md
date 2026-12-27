# ML system design practice

Phase 9 · Week 32: career

## Concept

Start from user decisions and latency constraints. Trace training data, feature generation, serving, feedback and safe fallback paths.

### Design a recommendation request

A store needs twenty suggestions from a catalog of two million products within 150 milliseconds.

1. Precompute item embeddings offline. At request time use the visitor's recent activity to retrieve a few hundred candidates.
2. Filter unavailable items and rank the survivors. Assign time budgets of 40 ms for retrieval, 60 for ranking and 50 for other work.
3. When ranking times out, use an eligible popular-items list. Log which path served the response and measure purchases against exposure.

> [!WARNING]
> Adding stage percentiles does not generally yield the same percentile for the complete request. Measure end-to-end latency directly.

## Worked example

A recommendation system may precompute candidates nightly and rank them at request time. A stale feature store can fall back to recent popular items.

## Try it

Draw the data path and specify freshness, failure mode and owner for each dependency.

## Check your reasoning

Separate the low-latency serving path from asynchronous feature computation. A fallback should be fast, measurable and independent of the failed dependency. Test it under a simulated outage.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Kubernetes concepts](../p9-9/README.md) · [Next — Uncertainty estimation and responsible AI](../p9-11/README.md)
