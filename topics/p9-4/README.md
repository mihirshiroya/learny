# CI/CD with GitHub Actions

Phase 9 · Week 30: serving

## Concept

Continuous integration checks proposed changes. Delivery promotes an immutable tested artifact through environments with explicit gates.

### Promote one tested artifact

An API release moves through checks, staging and production. The connection between those jobs is an immutable image digest.

1. On a pull request, run unit tests and evaluate a small fixed fixture. Keep deployment credentials outside these jobs.
2. After merge, build the image once and test its prediction endpoint in staging. Record the exact digest that passed.
3. Promote that digest after the release checks. If errors exceed the agreed limit, restore the previous digest and verify recovery.

> [!WARNING]
> Rebuilding from the same branch can resolve different dependencies. Mutable tags also make incident reconstruction difficult.

## Worked example

A workflow can run unit tests, build an image, test its health endpoint and require a metric threshold before promotion.

## Try it

Introduce a failing schema fixture and verify promotion is blocked while diagnostic results remain available.

## Check your reasoning

Fail the gate before any deployment step runs. Preserve the diagnostic report as a separate artifact and verify the previously deployed model version remains active.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Model and data versioning (MLflow, DVC)](../p9-3/README.md) · [Next — Cloud deployment basics](../p9-5/README.md)
