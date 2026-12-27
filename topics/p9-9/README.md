# Kubernetes concepts

Phase 9 · Week 31: operations

## Concept

A Pod groups running containers. A Deployment reconciles replica count and rollout state. A Service provides stable addressing across changing Pods.

### Follow traffic during a rollout

A Kubernetes Deployment manages three replicas of a model server. A Service gives clients a stable endpoint while Pods change.

1. Update the Pod template to the new image. With one surge replica and zero unavailable, the controller can start a fourth Pod.
2. Readiness probes keep the new Pod out of normal traffic until the model loads. The controller can then retire an old replica.
3. Watch available replicas, request failures and prediction quality during replacement. Pause the rollout if the new version causes regressions.

> [!WARNING]
> A surge requires spare capacity. A cluster sized for exactly three GPU Pods may leave the fourth pending indefinitely.

## Worked example

With three replicas, a failed readiness check should remove one endpoint from traffic while the controller maintains desired state.

## Try it

Sketch a rolling update and explain how requests, resource limits and readiness affect availability.

## Check your reasoning

Readiness controls traffic eligibility. Liveness can restart unhealthy containers and a Deployment manages replicas. Reserve enough capacity for overlapping versions during the rollout.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Data pipelines and orchestration](../p9-8/README.md) · [Next — ML system design practice](../p9-10/README.md)
