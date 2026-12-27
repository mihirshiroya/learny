# Structured output and tool calling

Phase 8 · Week 27: LLM basics

## Concept

Structured generation constrains syntax. Validation still needs types, allowed ranges and authorization. A proposed tool call is data until the application approves it.

### Validate a booking request

A proposed tool call asks to reserve four seats on Friday. Strict JSON still leaves important questions unanswered.

1. Check that quantity is an integer between one and six and the date includes a year and timezone context.
2. Resolve the requested event against current inventory under the signed-in customer's permissions.
3. Show the exact price and date before confirmation. Attach an operation ID so a repeated submission can return the first receipt.

> [!WARNING]
> A valid schema cannot guarantee availability. Enforce the final capacity check within the reservation transaction.

## Worked example

A calendar lookup can accept a date and a bounded result count. The server determines the authorized calendar independently of model text.

~~~python
def validate(request):
    if set(request) != {"limit"}:
        raise ValueError("Unexpected fields")
    n = request["limit"]
    if type(n) is not int or not 1 <= n <= 3:
        raise ValueError("Invalid result count")
    return n
assert validate({"limit": 2}) == 2
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Reject extra keys, invalid dates and oversized results. Return a typed error without running the tool.

## Check your reasoning

Reject unexpected fields and enforce a real integer for the limit because Python treats bool as a subclass of int. Validation of well-formed data still needs an independent permission check.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Prompt and context engineering](../p8-3/README.md) · [Next — Embeddings and vector databases](../p8-5/README.md)
