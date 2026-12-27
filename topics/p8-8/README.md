# RAG evaluation: retrieval and faithfulness

Phase 8 · Week 28: retrieval

## Concept

Retrieval recall measures evidence availability. Faithfulness asks whether generated claims are supported by supplied text. A grounded response may still omit crucial details.

## Worked example

If two of three required passages are found, recall is 2/3. If three of four claims are supported, claim support is 75%.

~~~python
relevant = {"p1", "p2", "p3"}
retrieved = ["p3", "p4", "p1"]
recall = len(relevant.intersection(retrieved)) / len(relevant)
supported = [True, True, False, True]
print(recall, sum(supported) / len(supported))
~~~

## Try it

Label retrieval, generation and citation errors separately so each failure points to a component.

## Check your reasoning

Two of three passages means about 66.7% recall. Three of four claims give 75% support. A short answer can be fully supported while missing key facts, so also measure coverage.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Reranking](../p8-7/README.md) · [Next — Agent loop, memory, planning](../p8-9/README.md)
