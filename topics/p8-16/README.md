# Measure and improve retrieval quality

Phase 8 · Project: Document assistant with evaluation

## Concept

Change one retrieval setting at a time. Use the same corpus and questions, and report paired changes alongside absolute recall.

### Read a paired retrieval experiment

Two retrievers run on the same fifty answerable questions. The first finds evidence for 35 and the second for 39.

1. Compare query IDs. Suppose 32 succeed on both systems, seven improve, three regress and eight remain misses.
2. The gain is four questions or eight percentage points. Inspect the three regressions for shared vocabulary or formatting.
3. Choose the next experiment from the missed cases, then confirm it on a fresh sample with the same retrieval budget.

> [!WARNING]
> Changing the number of returned passages changes the task. Record k and the context budget alongside each result.

## Worked example

| Original result | New hit | New miss | Total |
| --- | ---: | ---: | ---: |
| Hit | 32 | 3 | 35 |
| Miss | 7 | 8 | 15 |
| Total | 39 | 11 | 50 |

An increase from 30 to 36 hits among 40 answerable questions moves hit rate from 75% to 90%. Inspect regressions hidden by the net gain.

~~~python
baseline = [1, 0, 1, 0]
candidate = [1, 1, 0, 1]
changes = [b-a for a,b in zip(baseline, candidate)]
print("wins", changes.count(1), "regressions", changes.count(-1))
~~~

~~~output
wins 2 regressions 1
~~~

## Try it

Compare keyword, dense and fused retrieval and log latency and missed evidence for each.

## Check your reasoning

The absolute increase is 15 percentage points. Relative improvement is 20%. Report cases fixed and cases lost separately because a net gain can hide a serious regression.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Build a 50-question test set](../p8-15/README.md) · [Next — Add one agent tool with limits on what it may do](../p8-17/README.md)
