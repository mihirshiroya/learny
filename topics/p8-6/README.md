# Chunking and hybrid search

Phase 8 · Week 28: retrieval

## Concept

Chunking controls retrieval granularity. Lexical search preserves rare identifiers and dense search captures paraphrases. Rank fusion combines them despite incompatible score scales.

### Recover a product code and its meaning

A manual describes the error E41 as insufficient coolant flow. A technician searches for E41 pump trouble.

1. Split along section headings and keep the error identifier with its description. Retain a stable page reference for each piece.
2. Lexical retrieval can find E41 exactly. Dense retrieval may connect pump trouble to coolant flow without shared words.
3. Merge by reciprocal rank. With offset 60, ranks 1 and 4 contribute 1/61 + 1/64, about 0.032, beating a single rank 1 hit.

> [!WARNING]
> Overlapping chunks can return the same paragraph several times. Deduplicate before filling the context window.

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

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Split by headings, preserve source IDs and compare retrieval recall at two chunk sizes.

## Check your reasoning

A common reciprocal rank fusion score sums 1/(60+rank) over lists. Give missing documents zero contribution and keep stable IDs so identical chunks combine correctly.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Embeddings and vector databases](../p8-5/README.md) · [Next — Reranking](../p8-7/README.md)
