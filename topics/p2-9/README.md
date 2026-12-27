# Graphs: BFS, DFS, topological sort

Phase 2 · Week 8: graphs and strategy

## Concept

BFS explores distance layers using a queue. DFS follows a branch to completion. A topological ordering places dependencies first in an acyclic directed graph.

### Separate discovery from dependency order

A prerequisite graph can answer two different questions. Shortest distance counts edges. A valid course order must also respect every incoming prerequisite.

1. For A→B, A→C and C→B, BFS discovers B and C in the first layer.
2. For dependency order B begins with two prerequisites. Completing A leaves one of them outstanding.
3. C is now eligible. Completing it makes B eligible, so the schedule is A,C,B.

> [!WARNING]
> Mark a vertex when adding it to the BFS queue. Waiting until removal can enqueue it many times through different parents.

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

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Add B→A and detect the cycle by counting unprocessed vertices in a zero-indegree traversal.

## Check your reasoning

The added edge closes A→B→A. Kahn’s algorithm eventually runs out of zero-indegree nodes before processing all vertices. Some unprocessed vertices may merely depend on the cycle.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Heaps, priority queues, tries](../p2-8/README.md) · [Next — Dijkstra and A*](../p2-10/README.md)
