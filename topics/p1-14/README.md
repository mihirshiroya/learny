# HTTP and calling APIs

Phase 1 · Week 5: engineering

## Concept

HTTP separates transport status from response content. Check the status before decoding JSON and set a timeout so a stalled server cannot freeze the CLI.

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

## Try it

Mock success, timeout and malformed JSON. Retry only safe operations with bounded attempts.

## Check your reasoning

A successful empty list should be returned normally. A timeout warrants a controlled retry for safe reads. A malformed response should fail validation instead of masquerading as an empty result.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Virtual environments and dependencies](../p1-13/README.md) · [Next — async / await basics](../p1-15/README.md)
