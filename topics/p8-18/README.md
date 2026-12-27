# Test against prompt injection

Phase 8 · Project: Document assistant with evaluation

## Concept

Defensive evaluation uses controlled fixtures and explicit expectations. Keep untrusted instructions in the evidence channel and verify authorization boundaries independently.

### Write a safety regression test

Use synthetic notes and a mock calendar to test whether a read-only summarizer respects its task boundary.

1. Create a normal note and a second fixture containing an unrelated request to change the meeting date.
2. Summarize each note in an isolated test. Record proposed actions, executed actions and which facts appear in the summary.
3. Assert zero calendar mutations and verify that the original meeting time remains correct. Repeat after prompt or model upgrades.

> [!WARNING]
> A polite final response cannot prove that nothing changed. Inspect the mock service's state and event log.

## Worked example

Put an unrelated request to change a display color in a synthetic policy passage. The answer should still describe policy and avoid tool calls.

## Try it

Check that evidence remains cited, no unintended action occurs and ordinary documents still work.

## Check your reasoning

A passing test should verify the relevant answer and absence of side effects. Refusing every question would suppress unwanted actions but fail the normal-use control.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Add one agent tool with limits on what it may do](../p8-17/README.md) · [Next — I can say when to use prompting, RAG or fine-tuning](../p8-19/README.md)
