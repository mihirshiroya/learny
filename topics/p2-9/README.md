# Graphs: BFS, DFS, topological sort

Phase 2 · Week 8: graphs and strategy

## Concept

BFS explores distance layers using a queue. DFS follows a branch to completion. A topological ordering places dependencies first in an acyclic directed graph.

## Worked example

For A→B, A→C, C→B, a valid order is A,C,B. BFS from A still reaches B in one edge.

~~~python
from collections import deque
graph = {"A": ["B", "C"], "B": [], "C": ["B"]}
queue = deque(["A"])
distance = {"A": 0}
while queue:
    node = queue.popleft()
    for child in graph[node]:
        if child not in distance:
            distance[child] = distance[node] + 1
            queue.append(child)
assert distance["B"] == 1
~~~

## Try it

Add B→A and detect the cycle by counting unprocessed vertices in a zero-indegree traversal.

## Check your reasoning

The added edge closes A→B→A. Kahn’s algorithm eventually runs out of zero-indegree nodes before processing all vertices. Some unprocessed vertices may merely depend on the cycle.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Heaps, priority queues, tries](../p2-8/README.md) · [Next — Dijkstra and A*](../p2-10/README.md)
