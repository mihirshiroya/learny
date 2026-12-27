# Prompt and context engineering

Phase 8 · Week 27: LLM basics

## Concept

Prompt engineering specifies the task and output. Context engineering decides which evidence, examples and history enter the request and in what order.

## Worked example

For a policy assistant, include the question, current policy excerpts with IDs and an explicit abstention rule for missing evidence.

## Try it

Compare answers with a relevant passage, a distractor and no evidence. Score citations separately from wording.

## Check your reasoning

A good system cites the relevant passage, ignores the distractor and abstains when evidence is absent. If it answers from prior knowledge, explicitly check whether that violates your grounding requirement.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Model APIs and open models](../p8-2/README.md) · [Next — Structured output and tool calling](../p8-4/README.md)
