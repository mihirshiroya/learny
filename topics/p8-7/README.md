# Reranking

Phase 8 · Week 28: retrieval

## Concept

Reranking scores a small candidate set jointly with the query. It can improve ordering but cannot recover an omitted source.

## Worked example

Retrieve twenty inexpensive candidates, apply a cross-encoder and supply the best four to the generator. Record both stages separately.

## Try it

Measure ranking gain against latency. Identify a failed query where expanding retrieval matters more.

## Check your reasoning

Separate candidate recall from final ordering. If the required passage never enters the top twenty, change chunking or first-stage retrieval. If it enters but falls below four, inspect reranking.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Chunking and hybrid search](../p8-6/README.md) · [Next — RAG evaluation: retrieval and faithfulness](../p8-8/README.md)
