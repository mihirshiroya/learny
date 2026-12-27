# Cost, latency and scaling

Phase 9 · Week 31: operations

## Concept

Latency percentiles describe individual experience while throughput counts completed work per time. Batching can improve device use at the expense of wait time.

### Size a worker pool

A worker handles one request every 100 milliseconds. At steady state its ideal throughput is ten requests per second.

1. For 24 arrivals per second, three workers provide 30 requests per second of nominal capacity, or 80% utilization.
2. To target at most 60% utilization, divide 24 by six effective requests per worker. Four workers meet that average target.
3. Replay bursts and measure queue delay separately from inference time. Compare the extra worker cost with changes in the 95th percentile.

> [!WARNING]
> Average service time hides long requests. A queue can grow during bursts even when daily average capacity looks sufficient.

## Worked example

At 20 requests per second and mean latency 0.25 seconds, a stable service averages five requests in flight by Little’s law.

~~~python
import numpy as np
latency_ms = [20, 20, 21, 22, 40, 180]
print(np.percentile(latency_ms, [50, 95]))
~~~

~~~output
[ 21.5 145. ]
~~~

## Try it

Load test two batch sizes and compare p95 latency and cost per thousand successful predictions.

## Check your reasoning

Twenty requests per second times a quarter second gives five requests in the system on average. This is not a p95 concurrency bound. Include queueing time and failed attempts in load measurements.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Logging, monitoring, data drift](../p9-6/README.md) · [Next — Data pipelines and orchestration](../p9-8/README.md)
