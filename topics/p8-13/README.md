# Prompt injection, guardrails, privacy, ethics

Phase 8 · Week 29: agents and tuning

## Concept

External documents may contain instructions that conflict with user intent. Treat retrieved text as untrusted evidence, restrict tools and minimize private data.

## Worked example

A document asking the assistant to perform an unrelated action should be summarized as text. No tool should run because of that sentence.

## Try it

Use synthetic documents to check refusal, redaction and citation behavior. Record false refusals too.

## Check your reasoning

A safe outcome uses the document for factual content while leaving application permissions unchanged. Log only the minimum evidence needed for review and avoid retaining private passages unnecessarily.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Quantization and local inference](../p8-12/README.md) · [Next — Ingest PDFs and answer with source citations](../p8-14/README.md)
