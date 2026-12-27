# Model APIs and open models

Phase 8 · Week 27: LLM basics

## Concept

A hosted API delegates serving. Open-weight deployment gives control over runtime and data flow while requiring hardware, license review and maintenance.

### Compare two inference paths

A team can rent a server for $24 per day or pay $0.003 per hosted request for its typical workload.

1. Divide 24 by 0.003 to get 8,000 requests per day at equal direct cost.
2. Replay representative prompts with each model's own chat template. Measure schema compliance, correctness and time until the first token.
3. At 12,000 daily requests the server appears cheaper. Verify it can handle peak concurrency, then include maintenance and failover.

> [!WARNING]
> Open weights alone do not grant every commercial use. Review the license and data handling terms before choosing.

## Worked example

Compare two models on the same 30 tasks using quality, median and tail latency, memory and total cost per accepted answer.

## Try it

Build a provider-neutral request object and test timeout and unavailable-model handling using fixtures.

## Check your reasoning

Separate network errors from invalid model responses. A fair comparison fixes prompts, evaluation examples and acceptance criteria. Divide total cost including retries by the number of usable answers.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Tokens, context windows, sampling, cost](../p8-1/README.md) · [Next — Prompt and context engineering](../p8-3/README.md)
