# HTTP and calling APIs

Phase 1 · Week 5: engineering

## Concept

HTTP separates transport status from response content. Check the status before decoding JSON and set a timeout so a stalled server cannot freeze the CLI.

### Separate a network request from data processing

A request can fail before a response exists, return an unsuccessful status, or return valid HTTP with unexpected data. Each case needs a different response from the caller.

1. Pass a client as a function argument. A real client would use a configured base URL. The mock records calls without opening a connection.
2. Read the status first, then parse JSON. An empty list is a valid answer when no items match.
3. Replace the status method with a test exception. Verify that the JSON method is never called after that failure.

> [!WARNING]
> A timeout should bound waiting. Retry only when the request can safely be repeated and stop after a small number of attempts.

## Worked example

A successful request might return an empty items array. An HTTP 429 instead calls for respecting retry instructions.

~~~python
from unittest.mock import Mock
def items(client):
    response = client.get("/items", timeout=5)
    response.raise_for_status()
    return response.json()["items"]

client = Mock()
client.get.return_value.json.return_value = {"items": []}
assert items(client) == []
client.get.return_value.raise_for_status.assert_called_once()
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Mock success, timeout and malformed JSON. Retry only safe operations with bounded attempts.

## Check your reasoning

A successful empty list should be returned normally. A timeout warrants a controlled retry for safe reads. A malformed response should fail validation instead of masquerading as an empty result.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Virtual environments and dependencies](../p1-13/README.md) · [Next — async / await basics](../p1-15/README.md)
