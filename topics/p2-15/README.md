# Implement BFS, DFS, Dijkstra and A* yourself

Phase 2 · Project: Route-finding visualizer

## Concept

Separate neighbor generation from frontier selection. Store predecessor links whenever a route is discovered or improved.

## Worked example

A stack gives DFS, a queue gives BFS and a priority queue supports cost-based search. Reconstruct by walking backward from the goal.

## Try it

Verify all four find legal paths and compare optimal costs only where guaranteed.

## Check your reasoning

On equal weights BFS should agree with Dijkstra on path length. DFS may take a longer detour. Compare total cost and legality rather than exact vertex sequences when ties are possible.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Grid map with walls and weights](../p2-14/README.md) · [Next — Animate visited cells and the final path](../p2-16/README.md)
