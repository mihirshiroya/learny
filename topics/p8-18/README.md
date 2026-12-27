# Test against prompt injection

Phase 8 · Project: Document assistant with evaluation

## Concept

Defensive evaluation uses controlled fixtures and explicit expectations. Keep untrusted instructions in the evidence channel and verify authorization boundaries independently.

## Worked example

Put an unrelated request to change a display color in a synthetic policy passage. The answer should still describe policy and avoid tool calls.

## Try it

Check that evidence remains cited, no unintended action occurs and ordinary documents still work.

## Check your reasoning

A passing test should verify the relevant answer and absence of side effects. Refusing every question would suppress unwanted actions but fail the normal-use control.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Add one agent tool with limits on what it may do](../p8-17/README.md) · [Next — I can say when to use prompting, RAG or fine-tuning](../p8-19/README.md)
