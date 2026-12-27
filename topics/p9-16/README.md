# Containerize and deploy with CI/CD

Phase 9 · Project: Capstone: end-to-end AI product (start planning in week 27)

## Concept

Build once and promote the same image digest across stages. Version runtime settings separately and keep the previous compatible release available.

## Worked example

A staging smoke test sends a known example and verifies schema and version before shifting a small fraction of traffic.

## Try it

Practice reverting the release and check that older clients can still parse responses.

## Check your reasoning

Verify rollback with an actual old client request. Restoring an image alone may fail if a newer schema migration removed a required field. Plan backward-compatible deployment order.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Build data pipeline, model or LLM layer, API and UI](../p9-15/README.md) · [Next — Add tests, evaluation and monitoring](../p9-17/README.md)
