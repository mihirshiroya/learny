# Stacks, queues, linked lists

Phase 2 · Week 6: linear structures

## Concept

A stack removes the newest item. A queue removes the oldest. Linked nodes allow constant-time insertion given a predecessor but require traversal for indexed access.

## Worked example

Use list.pop for undo and deque.popleft for pending tasks. Removing index zero from a list shifts the remaining elements.

~~~python
from collections import deque
queue = deque("AB")
stack = list("AB")
assert queue.popleft() == "A"
assert stack.pop() == "B"
~~~

## Try it

Trace enqueue A, enqueue B, remove, enqueue C. Compare stack and queue outcomes.

## Check your reasoning

The queue removes A and ends with B,C. The stack removes B and ends with A,C. A linked list also needs a tail pointer for efficient append.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Two pointers, sliding window](../p2-3/README.md) · [Next — Binary search](../p2-5/README.md)
