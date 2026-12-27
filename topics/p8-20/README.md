# I report quality with numbers, not impressions

Phase 8 · Exit test

## Concept

A quality report needs denominators, model version, evaluation scope and uncertainty. Aggregate scores can conceal failures on small but important groups.

### Publish a scorecard readers can audit

A trial contains 40 answerable and ten unsupported questions. The assistant answers 36 of the first group correctly and declines eight of the second.

1. Report answer accuracy as 36/40 and correct abstention as 8/10. Include both counts so one unusual case has visible weight.
2. If both outcomes count equally, 44 of 50 responses meet the rubric. State how partial answers were judged.
3. Include an example failure, model version, index date, median cost and tail latency so the next run can be compared.

> [!WARNING]
> A single overall percentage hides small high-risk groups. Keep category results visible even when reporting a combined score.

## Worked example

Report 36/40 answerable hits and 8/10 correct abstentions separately. One abstention error changes the second rate by ten percentage points.

## Try it

Add median and p95 latency, cost per success and three representative failure categories.

## Check your reasoning

Report 90% retrieval success and 80% abstention accuracy with both denominators. Small samples warrant uncertainty intervals and a larger follow-up set before making strong reliability claims.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — I can say when to use prompting, RAG or fine-tuning](../p8-19/README.md) · [Next — FastAPI model service](../p9-1/README.md)
