# Grid map with walls and weights

Phase 2 · Project: Route-finding visualizer

## Concept

A grid becomes a graph when legal cells are vertices and allowed moves are edges. Define whether a weight is paid on entry or exit.

### Translate a board into neighbors

Graph algorithms only need legal neighbors and their costs. You can generate those neighbors on demand without storing a full adjacency matrix.

1. For cell (1,1) try four coordinate offsets. Test row and column bounds before indexing.
2. Discard walls, then yield each remaining coordinate with the cost of entering it.
3. Set the starting distance to zero. A path with three moves pays three entry costs even though it visits four cells.

> [!WARNING]
> Python accepts negative indices. An unchecked step above row zero can accidentally connect the map to its last row.

## Worked example

In a four-way map, a corner has at most two neighbors. A wall removes a vertex and every incident edge.

## Try it

Test start equal to goal, an isolated goal and a route around an expensive cell.

## Check your reasoning

Start equal to goal has cost zero. An isolated destination should return an explicit unreachable result. A long cheap route may beat a shorter high-cost route.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Discrete maths: sets, logic, counting](../p2-13/README.md) · [Next — Implement BFS, DFS, Dijkstra and A* yourself](../p2-15/README.md)
