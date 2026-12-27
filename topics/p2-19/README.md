# I can state the complexity of each algorithm I used

Phase 2 · Exit test

## Concept

State which variable grows and which operations dominate. Graph storage, frontier and visited set can all contribute to memory.

## Worked example

BFS with adjacency lists visits V vertices and scans E edges in O(V+E). A dense adjacency matrix can require O(V²) scans.

## Try it

Annotate each implementation with its assumptions and explain the heap overhead in weighted search.

## Check your reasoning

For nonnegative weights, a binary heap implementation with decrease-key can run in O((V+E) log V). Lazy duplicates can grow to O(E) heap entries. State the implementation you analyzed.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — I solved 40 problems, including 10 of medium difficulty](../p2-18/README.md) · [Next — Vectors, matrices, dot product, norms](../p3-1/README.md)
