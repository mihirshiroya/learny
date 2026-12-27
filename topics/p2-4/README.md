# Stacks, queues, linked lists

Phase 2 · Week 6: linear structures

## Concept

A stack removes the newest item. A queue removes the oldest. Linked nodes allow constant-time insertion given a predecessor but require traversal for indexed access.

### Build a queue for a help desk

First-in-first-out is appropriate for requests of equal urgency. Last-in-first-out instead models undo, where you must reverse the newest change first.

1. Append tickets A, B and C to a deque. The left end holds the oldest ticket.
2. Remove A with popleft and append D. The remaining order is B, C, D.
3. Implementing this with linked nodes requires updating a head reference and resetting the tail when the final node leaves.

> [!WARNING]
> Using a Python list for repeated removal at index zero shifts the remaining elements and can turn a linear traversal into quadratic work.

## Worked example

Use list.pop for undo and deque.popleft for pending tasks. Removing index zero from a list shifts the remaining elements.

~~~python
from collections import deque
queue = deque("AB")
stack = list("AB")
assert queue.popleft() == "A"
assert stack.pop() == "B"
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Trace enqueue A, enqueue B, remove, enqueue C. Compare stack and queue outcomes.

## Check your reasoning

The queue removes A and ends with B,C. The stack removes B and ends with A,C. A linked list also needs a tail pointer for efficient append.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Two pointers, sliding window](../p2-3/README.md) · [Next — Binary search](../p2-5/README.md)
