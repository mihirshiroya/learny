# Publish a README, architecture diagram and demo video

Phase 9 · Project: Capstone: end-to-end AI product (start planning in week 27)

## Concept

A release guide explains reproduction, intended use, limitations and maintenance. A diagram should show data movement and ownership boundaries.

### Document one reproducible result

A reviewer has two minutes to decide whether to run a document search project. Put one sample question and its expected citation near the top.

1. Show the shortest clean-install path using a small redistributable fixture. Specify any required model downloads and expected disk use.
2. Draw separate ingestion and query paths. Label the shared index and show where evidence becomes a citation.
3. Record a successful lookup followed by an unsupported query. Link the evaluation command and list known failure cases.

> [!WARNING]
> A demo recorded against a private dataset cannot be reproduced from the public repository. Test every instruction in a clean checkout.

## Worked example

Record a short demonstration from a clean start through one success and one failure. Link the exact release and dataset version.

## Try it

Ask a reviewer to reproduce the demo using only the README and record every undocumented dependency.

## Check your reasoning

A good demo shows a user decision, its supporting evidence and a visible fallback. The diagram should name each data store, network boundary and service owner. Check links and setup from an empty directory.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Add tests, evaluation and monitoring](../p9-17/README.md) · [Next — A stranger can use my live demo](../p9-19/README.md)
