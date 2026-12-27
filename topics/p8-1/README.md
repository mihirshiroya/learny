# Tokens, context windows, sampling, cost

Phase 8 · Week 27: LLM basics

## Concept

Context budgets include instructions, conversation, retrieved passages and generation. Sampling settings affect output variation. Providers can charge different input and output rates.

### Budget a support conversation

A chat model with an 8,192-token window needs room for its reply. Suppose a ticket contains a long history and three retrieved policies.

1. Reserve 1,024 tokens for generation. Instructions and message wrappers consume another 768, leaving 6,400.
2. If history takes 4,000 tokens, three passages of 900 each exceed the remainder by 300. Remove a redundant passage and recount with the model tokenizer.
3. At hypothetical prices of $2 per million input and $8 per million output tokens, 6,568 input and 500 output cost $0.017136.

> [!WARNING]
> A token limit caps generation. Charging every request for the maximum can overstate actual spend. Check usage records and the provider's billing rules.

## Worked example

With a 4096-token limit and 800 reserved for the response, a 500-token instruction leaves 2796 for history and evidence.

~~~python
context, reserve, instructions = 4096, 800, 500
remaining = context - reserve - instructions
assert remaining == 2796
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Calculate cost for 1000 requests using documented rates and include retries and output length variation.

## Check your reasoning

The input budget after reserving output is 3296 tokens. Subtracting 500 leaves 2796. For per-million pricing multiply each token count by its own rate, sum, then divide by one million.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — I can draw a Transformer block and explain each part](../p7-19/README.md) · [Next — Model APIs and open models](../p8-2/README.md)
