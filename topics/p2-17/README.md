# Compare run time and nodes visited

Phase 2 · Project: Route-finding visualizer

## Concept

Wall-clock time includes rendering and runtime noise. Expanded-node counts isolate some of the algorithmic work.

## Worked example

Run each method on the same seeded maps with drawing disabled. Report median duration, path cost and expansions.

## Try it

Repeat with dense walls and explain when a heuristic saves little work.

## Check your reasoning

Compare medians and dispersion on identical maps. A* can expand fewer nodes yet take longer on tiny grids because computing heuristics and managing priorities adds overhead.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Animate visited cells and the final path](../p2-16/README.md) · [Next — I solved 40 problems, including 10 of medium difficulty](../p2-18/README.md)
