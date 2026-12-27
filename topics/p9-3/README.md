# Model and data versioning (MLflow, DVC)

Phase 9 · Week 30: serving

## Concept

DVC tracks data references and pipeline stages. MLflow records parameters, metrics and artifacts. A production prediction should resolve to a specific release.

## Worked example

Store the Git commit and DVC data revision as run tags. Connect the registered model version to the training run and evaluation report.

## Try it

Rebuild from an older revision and compare schema, row counts and evaluation tolerance.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Docker](../p9-2/README.md) · [Next — CI/CD with GitHub Actions](../p9-4/README.md)
