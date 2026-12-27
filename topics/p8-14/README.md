# Ingest PDFs and answer with source citations

Phase 8 · Project: Document assistant with evaluation

## Concept

PDF extraction can lose page order, tables and headings. Preserve document version, original page number and span offsets through chunking.

## Worked example

A passage ID such as handbook-v2-p14-c3 lets a user reopen the exact source and distinguish it from a superseded edition.

## Try it

Sample five citations and verify each against the rendered page. Flag image-only pages for OCR.

## Check your reasoning

Verify page numbers against printed labels as well as PDF indices because covers can offset them. Missing text after extraction may indicate an image-only page requiring a different ingestion path.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Prompt injection, guardrails, privacy, ethics](../p8-13/README.md) · [Next — Build a 50-question test set](../p8-15/README.md)
