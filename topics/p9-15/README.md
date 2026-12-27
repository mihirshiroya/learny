# Build data pipeline, model or LLM layer, API and UI

Phase 9 · Project: Capstone: end-to-end AI product (start planning in week 27)

## Concept

A vertical slice connects one real input to one visible result. Define contracts at each boundary and version input schemas with the model.

## Worked example

For a document assistant, ingest a page, retrieve a passage, answer through an API and show the original page beside the answer.

## Try it

Trace one request end to end and verify the UI handles missing evidence and a timed-out backend.

## Check your reasoning

A trace should identify the input version, selected evidence, model version and response status without storing sensitive raw content. Missing evidence should trigger a distinct state from service failure.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Write a one-page problem statement and success metric](../p9-14/README.md) · [Next — Containerize and deploy with CI/CD](../p9-16/README.md)
