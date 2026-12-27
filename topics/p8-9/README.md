# Agent loop, memory, planning

Phase 8 · Week 29: agents and tuning

## Concept

An agent alternates observation, decision and bounded action. State stores task progress. Memory should retain only necessary information with clear expiry.

## Worked example

A research assistant searches once, reads two results and then summarizes. A repeated identical action can trigger a stop condition.

~~~python
seen = set()
actions = ["search", "read", "read", "answer"]
for action in actions[:3]:
    if action in seen:
        break
    seen.add(action)
    print(action)
assert len(seen) == 2
~~~

## Try it

Set limits on steps, tool calls and elapsed time. Test a tool that returns the same observation repeatedly.

## Check your reasoning

Record the tool name and normalized arguments as an action identity. A repeated call may be legitimate after state changes. Bound retries by both total budget and meaningful progress.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — RAG evaluation: retrieval and faithfulness](../p8-8/README.md) · [Next — Model Context Protocol (MCP)](../p8-10/README.md)
