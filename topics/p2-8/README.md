# Heaps, priority queues, tries

Phase 2 · Week 7: search and trees

## Concept

A heap exposes one extreme efficiently. A priority queue can use a heap plus a counter to break ties. A trie shares prefixes among string keys.

## Worked example

Keep the three largest scores in a min-heap of size three. A trie instead answers which words begin with pre.

~~~python
from heapq import heappush, heappop
heap = []
for index, job in enumerate([{"id": 7}, {"id": 3}]):
    heappush(heap, (1, index, job))
assert heappop(heap)[2]["id"] == 7
~~~

## Try it

Insert equal priorities with noncomparable payloads. Use a counter to preserve arrival order.

## Check your reasoning

Store triples of priority, sequence number and payload. The increasing sequence number breaks equal-priority ties before Python ever needs to compare arbitrary payloads.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Trees, binary search trees, traversals](../p2-7/README.md) · [Next — Graphs: BFS, DFS, topological sort](../p2-9/README.md)
