# Chunking and hybrid search

Phase 8 · Week 28: retrieval

## Concept

Chunking controls retrieval granularity. Lexical search preserves rare identifiers and dense search captures paraphrases. Rank fusion combines them despite incompatible score scales.

## Worked example

A query mentioning policy HR-17 benefits from exact matching. A paraphrase of its leave rules can benefit from vector search.

~~~python
from collections import Counter
scores = Counter()
for ranking in [["a", "b", "c"], ["b", "c", "a"]]:
    for rank, key in enumerate(ranking, start=1):
        scores[key] += 1 / (60 + rank)
assert scores.most_common(1)[0][0] == "b"
~~~

## Try it

Split by headings, preserve source IDs and compare retrieval recall at two chunk sizes.

## Check your reasoning

A common reciprocal rank fusion score sums 1/(60+rank) over lists. Give missing documents zero contribution and keep stable IDs so identical chunks combine correctly.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Embeddings and vector databases](../p8-5/README.md) · [Next — Reranking](../p8-7/README.md)
