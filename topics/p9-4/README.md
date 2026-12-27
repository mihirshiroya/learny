# CI/CD with GitHub Actions

Phase 9 · Week 30: serving

## Concept

Continuous integration checks proposed changes. Delivery promotes an immutable tested artifact through environments with explicit gates.

## Worked example

A workflow can run unit tests, build an image, test its health endpoint and require a metric threshold before promotion.

## Try it

Introduce a failing schema fixture and verify promotion is blocked while diagnostic results remain available.

## Check your reasoning

Fail the gate before any deployment step runs. Preserve the diagnostic report as a separate artifact and verify the previously deployed model version remains active.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Model and data versioning (MLflow, DVC)](../p9-3/README.md) · [Next — Cloud deployment basics](../p9-5/README.md)
