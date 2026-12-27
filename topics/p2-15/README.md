# Implement BFS, DFS, Dijkstra and A* yourself

Phase 2 · Project: Route-finding visualizer

## Concept

Separate neighbor generation from frontier selection. Store predecessor links whenever a route is discovered or improved.

### Test one graph through four strategies

An identical graph adapter makes differences in the search policy visible. Use a small board whose cheapest route has more steps than the most direct one.

1. Make the top row cost 1,9,1 and the bottom row cost 1,1,1. Start at the upper left and end at the upper right.
2. With entry costs the direct path costs 10. Going around the lower row costs 4.
3. BFS favors two steps. Dijkstra and A* with a valid lower bound should choose four cheap steps. DFS depends on neighbor order.

> [!WARNING]
> Verify every reconstructed move before comparing scores. An illegal diagonal can create an apparently excellent result.

## Worked example

A stack gives DFS, a queue gives BFS and a priority queue supports cost-based search. Reconstruct by walking backward from the goal.

## Try it

Verify all four find legal paths and compare optimal costs only where guaranteed.

## Check your reasoning

On equal weights BFS should agree with Dijkstra on path length. DFS may take a longer detour. Compare total cost and legality rather than exact vertex sequences when ties are possible.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Grid map with walls and weights](../p2-14/README.md) · [Next — Animate visited cells and the final path](../p2-16/README.md)
