# Prompt and context engineering

Phase 8 · Week 27: LLM basics

## Concept

Prompt engineering specifies the task and output. Context engineering decides which evidence, examples and history enter the request and in what order.

### Diagnose an ambiguous extraction

An invoice lists a subtotal of 80, tax of 8 and amount due of 88. A request to extract the price admits multiple defensible answers.

1. Define the field as the final payable amount after tax and discounts. Specify how to represent currency and missing information.
2. Supply a contrasting example where the invoice has already been paid and the amount due is zero.
3. Hold the documents and decoding settings fixed while testing the revised instruction. Track wrong values separately from missing values.

> [!WARNING]
> Showing only positive examples can teach the model to invent a value whenever the field is absent.

## Worked example

For a policy assistant, include the question, current policy excerpts with IDs and an explicit abstention rule for missing evidence.

## Try it

Compare answers with a relevant passage, a distractor and no evidence. Score citations separately from wording.

## Check your reasoning

A good system cites the relevant passage, ignores the distractor and abstains when evidence is absent. If it answers from prior knowledge, explicitly check whether that violates your grounding requirement.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Model APIs and open models](../p8-2/README.md) · [Next — Structured output and tool calling](../p8-4/README.md)
