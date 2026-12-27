# Embeddings and vector databases

Phase 8 · Week 28: retrieval

## Concept

Embeddings map semantic content to vectors. A vector index approximates nearest-neighbor search to trade recall for latency. Similarity requires compatible models and preprocessing.

### Understand cosine ranking

A query vector (1,0) points along the first axis. Two candidate documents produce vectors (3,4) and (2,0).

1. Raw dot products are 3 and 2. The longer vector wins under this scoring rule.
2. Divide by vector lengths of 5 and 2. Cosine similarities become 0.6 and 1.0, so the perfectly aligned second document wins.
3. Check the embedding model's recommended metric and index configuration. Unit vectors give identical rankings under dot product and cosine.

> [!WARNING]
> Two encoders may produce equal dimensions but unrelated coordinate systems. Rebuild the index when the embedding space changes.

## Worked example

For unit vectors dot product equals cosine similarity. Mixing vectors from two unrelated embedding models invalidates the ranking.

~~~python
import numpy as np
docs = np.array([[1., 0.], [1., 1.], [0., 2.]])
unit = docs / np.linalg.norm(docs, axis=1, keepdims=True)
query = np.array([1., 0.])
print(np.argsort(-(unit @ query)))
~~~

~~~output
[0 1 2]
~~~

## Try it

Compare approximate results to exact search on 100 queries and measure overlap at ten.

## Check your reasoning

For each query compare the approximate top ten IDs with the exact top ten and divide the overlap by ten. Average across queries and report lookup latency alongside recall.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Structured output and tool calling](../p8-4/README.md) · [Next — Chunking and hybrid search](../p8-6/README.md)
