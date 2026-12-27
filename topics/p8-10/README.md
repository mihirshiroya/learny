# Model Context Protocol (MCP)

Phase 8 · Week 29: agents and tuning

## Concept

MCP defines how clients discover capabilities and exchange structured messages with servers. Tools perform operations and resources expose readable context.

## Worked example

A local documentation server can expose a read-only lookup tool with a query schema. The host decides whether a call is permitted.

## Try it

Draw initialization, capability discovery, call and result. Handle an unavailable server and a malformed response.

## Check your reasoning

Clients negotiate capabilities before discovery and invocation. Detect unavailable tools before requesting execution, validate results against expectations and close resources after timeout or cancellation.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Agent loop, memory, planning](../p8-9/README.md) · [Next — Fine-tuning with LoRA / QLoRA](../p8-11/README.md)
