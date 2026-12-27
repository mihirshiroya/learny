# Cost, latency and scaling

Phase 9 · Week 31: operations

## Concept

Latency percentiles describe individual experience while throughput counts completed work per time. Batching can improve device use at the expense of wait time.

## Worked example

At 20 requests per second and mean latency 0.25 seconds, a stable service averages five requests in flight by Little’s law.

~~~python
import numpy as np
latency_ms = [20, 20, 21, 22, 40, 180]
print(np.percentile(latency_ms, [50, 95]))
~~~

## Try it

Load test two batch sizes and compare p95 latency and cost per thousand successful predictions.

## Check your reasoning

Twenty requests per second times a quarter second gives five requests in the system on average. This is not a p95 concurrency bound. Include queueing time and failed attempts in load measurements.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Logging, monitoring, data drift](../p9-6/README.md) · [Next — Data pipelines and orchestration](../p9-8/README.md)
