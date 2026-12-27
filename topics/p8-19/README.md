# I can say when to use prompting, RAG or fine-tuning

Phase 8 · Exit test

## Concept

Prompting changes the task description. Retrieval supplies changing facts. Fine-tuning adjusts learned behavior from examples and requires evaluation and maintenance.

### Locate the missing capability

A returns assistant uses the wrong tone, cites outdated deadlines and sometimes skips required fields. Each symptom suggests a different intervention.

1. Test a clearer instruction with two short examples for tone. Enforce required fields through a validated schema.
2. Retrieve current, dated policy passages for deadlines and verify which revision applies to the order.
3. If consistent phrasing still requires many examples, evaluate a small supervised adapter against the prompt baseline on unseen cases.

> [!WARNING]
> Encoding changing policies in weights makes corrections expensive. Keep frequently edited facts in a versioned source.

## Worked example

A weekly price list belongs in a current source. A repeated output style might benefit from examples first and a tuned model if failures persist.

## Try it

Choose a strategy for three product requirements and name the cheapest experiment that could invalidate each choice.

## Check your reasoning

Try constrained output and prompting for formatting, retrieval for fresh facts and adapter training for repeatable learned behavior after cheaper approaches fail. Compare them against the same held-out cases.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Test against prompt injection](../p8-18/README.md) · [Next — I report quality with numbers, not impressions](../p8-20/README.md)
