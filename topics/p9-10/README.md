# ML system design practice

Phase 9 · Week 32: career

## Concept

Start from user decisions and latency constraints. Trace training data, feature generation, serving, feedback and safe fallback paths.

## Worked example

A recommendation system may precompute candidates nightly and rank them at request time. A stale feature store can fall back to recent popular items.

## Try it

Draw the data path and specify freshness, failure mode and owner for each dependency.

## Check your reasoning

Separate the low-latency serving path from asynchronous feature computation. A fallback should be fast, measurable and independent of the failed dependency. Test it under a simulated outage.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Kubernetes concepts](../p9-9/README.md) · [Next — Uncertainty estimation and responsible AI](../p9-11/README.md)
