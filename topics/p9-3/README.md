# Model and data versioning (MLflow, DVC)

Phase 9 · Week 30: serving

## Concept

DVC tracks data references and pipeline stages. MLflow records parameters, metrics and artifacts. A production prediction should resolve to a specific release.

### Reconstruct a training run

A classifier improved last week, but today's run with the same code cannot reproduce the score. The training table was refreshed overnight.

1. Use DVC to identify the dataset snapshot through its versioned metadata. Ensure the underlying data is retained in authorized storage.
2. Record the Git revision, data reference, split assignment and environment alongside hyperparameters in MLflow.
3. Retrieve the original artifacts and compare row counts and label distributions before comparing model outputs.

> [!WARNING]
> A random seed chooses positions in an ordered collection. Changing row order can change the selected people even with an identical seed.

## Worked example

Store the Git commit and DVC data revision as run tags. Connect the registered model version to the training run and evaluation report.

## Try it

Rebuild from an older revision and compare schema, row counts and evaluation tolerance.

## Check your reasoning

Compare the retrieved data digest, code commit, preprocessing configuration and environment versions first. Use explicit numerical tolerances when nondeterministic operations prevent bit-identical predictions.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Docker](../p9-2/README.md) · [Next — CI/CD with GitHub Actions](../p9-4/README.md)
