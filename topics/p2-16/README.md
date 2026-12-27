# Animate visited cells and the final path

Phase 2 · Project: Route-finding visualizer

## Concept

Expose algorithm events independently of rendering. Discovery, expansion and final-path events answer different questions.

### Turn a search into reproducible frames

Record the sequence of decisions as small events. A renderer can then replay the same algorithm at different speeds without interfering with correctness.

1. Emit a discovery event when a neighbor first enters the frontier.
2. Emit expansion only for a valid current heap entry. Keep obsolete entries out of the visualization.
3. Once the destination settles, reconstruct the parent chain and replay it in reverse order from the start.

> [!WARNING]
> Copy the necessary event values. Saving references to a changing frontier can make every replay frame show the final state.

## Worked example

A cell may enter a priority queue twice before its best cost is settled. Color frontier and settled cells separately.

## Try it

Replay a saved event stream at two speeds and verify identical final paths.

## Check your reasoning

The renderer should consume immutable events without altering the frontier. An outdated heap entry must not settle a vertex twice. The reconstructed path must end at the requested goal.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Implement BFS, DFS, Dijkstra and A* yourself](../p2-15/README.md) · [Next — Compare run time and nodes visited](../p2-17/README.md)
