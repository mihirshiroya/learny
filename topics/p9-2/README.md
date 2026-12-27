# Docker

Phase 9 · Week 30: serving

## Concept

A Docker image packages a filesystem and startup command. A container is a running instance with its own writable layer. Reusable dependency layers speed rebuilds.

## Worked example

Copy the lockfile and install dependencies before copying application code. Rebuilding after a code change can then reuse the dependency layer.

## Try it

Run as a non-root user with a read-only model mount. Confirm configuration comes from runtime settings.

## Check your reasoning

A useful smoke test starts a clean container using only documented mounts and environment settings. Check that the runtime user can read the artifact without needing write access to it.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — FastAPI model service](../p9-1/README.md) · [Next — Model and data versioning (MLflow, DVC)](../p9-3/README.md)
