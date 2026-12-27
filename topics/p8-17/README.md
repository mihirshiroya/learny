# Add one agent tool with limits on what it may do

Phase 8 · Project: Document assistant with evaluation

## Concept

A least-privilege tool exposes a narrow operation and validates inputs independently of the model. Enforce identity, limits and timeouts on the server.

### Scope a read-only tool

A campus assistant should look up the opening hours of one library branch. A narrow contract makes its behavior easy to inspect.

1. Accept a known branch ID and a local calendar date. Reject unknown fields and invalid dates before making a request.
2. Resolve the branch through a fixed internal directory. Apply a timeout and return only the schedule and its last update time.
3. Distinguish a confirmed closure from an unavailable schedule so the assistant can respond accurately during outages.

> [!WARNING]
> A network failure is missing evidence. Converting it into an empty schedule can send users away from an open branch.

## Worked example

A glossary tool accepts a short term and returns at most three public definitions. It has no general filesystem or network capability.

## Try it

Test invalid term lengths and repeated requests. Assert a rejected call has no external effect.

## Check your reasoning

The server must enforce the limit even when the caller omits it or supplies a larger value. A test double can record invocations to prove invalid requests never reached the tool.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Measure and improve retrieval quality](../p8-16/README.md) · [Next — Test against prompt injection](../p8-18/README.md)
