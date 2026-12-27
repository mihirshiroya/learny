# Dijkstra and A*

Phase 2 · Week 8: graphs and strategy

## Concept

Dijkstra expands the lowest known path cost with nonnegative edges. A* adds a lower bound on remaining cost. Consistent heuristics allow settled nodes to stay closed.

### Relax a weighted edge

Relaxation means replacing a known route when a cheaper route is discovered. The heap can temporarily contain several entries for the same destination.

1. Start with A at cost 0. Inspect its edges and push B at 7 and C at 2.
2. Pop C first. Going to B from C adds 2, so the improved cost is 4. Record C as B’s parent.
3. Pop B at 4 and later ignore B at 7. With A* the heap also includes the estimated remaining distance while stored path costs stay exact.

> [!WARNING]
> Stopping when the goal is first discovered would return 7. For Dijkstra with nonnegative costs wait until the goal is removed at its best cost.

## Worked example

| Expanded | Best A | Best B | Best C | Pending entries |
|---|---:|---:|---:|---|
| None | 0 | ∞ | ∞ | A 0 |
| A | 0 | 7 | 2 | C 2, B 7 |
| C | 0 | 4 | 2 | B 4, B 7 |
| B | 0 | 4 | 2 | B 7 (obsolete) |

A direct edge costing 7 loses to two edges costing 2 each. BFS minimizes hops and may choose the expensive route.

~~~python
from heapq import heappop, heappush
edges = {"A": [("B", 7), ("C", 2)], "C": [("B", 2)], "B": []}
queue, best = [(0, "A")], {"A": 0}
while queue:
    cost, u = heappop(queue)
    if cost != best[u]:
        continue
    for v, weight in edges[u]:
        new = cost + weight
        if new < best.get(v, float("inf")):
            best[v] = new
            heappush(queue, (new, v))
assert best["B"] == 4
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Use Manhattan distance times the minimum move cost on a four-way grid. Compare with a zero heuristic.

## Check your reasoning

A zero heuristic reduces A* to Dijkstra. Each move changes Manhattan distance by at most one, so multiplying by the cheapest move gives a consistent bound under the stated movement rules.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Graphs: BFS, DFS, topological sort](../p2-9/README.md) · [Next — Recursion and backtracking](../p2-11/README.md)
