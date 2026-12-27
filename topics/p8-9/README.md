# Agent loop, memory, planning

Phase 8 · Week 29: agents and tuning

## Concept

An agent alternates observation, decision and bounded action. State stores task progress. Memory should retain only necessary information with clear expiry.

### Plan a bounded investigation

A shipment assistant needs an order record before it can look up a carrier event. Track these dependencies explicitly.

1. Start with the user's order reference and a budget of three reads. Resolve the authorized record and store its shipment ID.
2. Read the latest event. A missing timestamp means the arrival time is unknown, even if an older estimate exists.
3. Use the remaining read only for a transient failure. Return the last verified status when the budget expires.

> [!WARNING]
> Remembering an estimate indefinitely makes it look current. Store observation time and expire volatile fields.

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

~~~output
search
read
~~~

## Try it

Set limits on steps, tool calls and elapsed time. Test a tool that returns the same observation repeatedly.

## Check your reasoning

Record the tool name and normalized arguments as an action identity. A repeated call may be legitimate after state changes. Bound retries by both total budget and meaningful progress.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — RAG evaluation: retrieval and faithfulness](../p8-8/README.md) · [Next — Model Context Protocol (MCP)](../p8-10/README.md)
