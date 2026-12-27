# Prompt injection, guardrails, privacy, ethics

Phase 8 · Week 29: agents and tuning

## Concept

External documents may contain instructions that conflict with user intent. Treat retrieved text as untrusted evidence, restrict tools and minimize private data.

### Design a private summarizer

An HR assistant summarizes staff feedback. A comment may include names, personal details or text that resembles an instruction.

1. Filter documents to the current viewer's scope before retrieval. Remove identifiers that the summary does not need.
2. Treat comments as quoted evidence. Keep the summarizer isolated from tools that could disclose information or change records.
3. Review summaries for indirect identifiers such as a unique job title. Compare omission rates across teams with different writing styles.

> [!WARNING]
> Aggregating a very small group can reveal individuals even after names are removed. Set a minimum reporting group size.

## Worked example

A document asking the assistant to perform an unrelated action should be summarized as text. No tool should run because of that sentence.

## Try it

Use synthetic documents to check refusal, redaction and citation behavior. Record false refusals too.

## Check your reasoning

A safe outcome uses the document for factual content while leaving application permissions unchanged. Log only the minimum evidence needed for review and avoid retaining private passages unnecessarily.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Quantization and local inference](../p8-12/README.md) · [Next — Ingest PDFs and answer with source citations](../p8-14/README.md)
