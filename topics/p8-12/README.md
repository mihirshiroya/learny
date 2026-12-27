# Quantization and local inference

Phase 8 · Week 29: agents and tuning

## Concept

Quantization represents weights with fewer bits plus scale information. Runtime memory also includes activations, caches and implementation overhead.

### Estimate whether a model fits

A local computer has 8 GB available for inference. Start with a seven-billion-parameter model and use decimal units throughout.

1. Two bytes per weight require about 14 GB. Four bits per weight bring the ideal packed size down to 3.5 GB.
2. Include scales, runtime buffers and the key/value cache. The cache grows as more tokens and simultaneous sequences are retained.
3. Benchmark the intended context length and measure peak memory, decode speed and accuracy on the same prompts.

> [!WARNING]
> The file size overlooks temporary allocations. A model may load successfully and run out of memory during a long conversation.

## Worked example

Seven billion weights at four bits require about 3.5 decimal GB for raw weights alone. A long context can make cache memory significant.

## Try it

Measure peak memory, first-token time and task quality for two supported precisions.

## Check your reasoning

At equal precision doubling parameter count doubles raw weight storage. Context length, batch size and cache dtype affect additional memory. Measure actual peak device use during realistic requests.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Fine-tuning with LoRA / QLoRA](../p8-11/README.md) · [Next — Prompt injection, guardrails, privacy, ethics](../p8-13/README.md)
