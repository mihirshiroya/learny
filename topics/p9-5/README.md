# Cloud deployment basics

Phase 9 · Week 31: operations

## Concept

A hosted service needs compute, networking, secrets management and durable artifact storage. Readiness should only succeed after required resources load.

## Worked example

A new replica may answer a process health check before weights load. Send traffic only after its readiness probe succeeds.

## Try it

Estimate cold-start time, set a spending limit and document a rollback to the previous image.

## Check your reasoning

Define startup, readiness and liveness separately. Slow weight loading should delay traffic without causing endless restarts. Size replicas from measured startup time, request rate and headroom.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — CI/CD with GitHub Actions](../p9-4/README.md) · [Next — Logging, monitoring, data drift](../p9-6/README.md)
