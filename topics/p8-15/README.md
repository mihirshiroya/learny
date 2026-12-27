# Build a 50-question test set

Phase 8 · Project: Document assistant with evaluation

## Concept

A useful evaluation set covers representative requests, edge cases and questions that should be declined. Label supporting evidence before reviewing model output.

### Sample a useful benchmark

A support team wants fifty questions to catch regressions in a handbook assistant. Begin with distinct user needs rather than fifty variations of one request.

1. Allocate 20 direct lookups, 10 paraphrases, 10 multi-section questions and 10 questions the handbook cannot answer.
2. Record acceptable answers and source spans before running the system. Ask a second reader to resolve ambiguous labels.
3. Keep related phrasings together when separating development and evaluation. Score abstention on the ten unsupported questions separately.

> [!WARNING]
> A deliberately balanced test set may overrepresent rare tasks. Report the sample composition before estimating production quality.

## Worked example

Allocate 20 direct questions, 10 paraphrases, 10 multi-source cases and 10 unanswerable cases. Record expected claims and passage IDs.

## Try it

Freeze a held-out subset and ask a second reviewer to resolve ambiguous labels.

## Check your reasoning

A direct lookup needs an identifiable supporting span. Multi-source questions need all required spans. For unanswerable cases the expected result is abstention, not a vague or unrelated citation.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Ingest PDFs and answer with source citations](../p8-14/README.md) · [Next — Measure and improve retrieval quality](../p8-16/README.md)
