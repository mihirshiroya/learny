# Compare run time and nodes visited

Phase 2 · Project: Route-finding visualizer

## Concept

Wall-clock time includes rendering and runtime noise. Expanded-node counts isolate some of the algorithmic work.

### Make a fair benchmark

A fast search can still return a more expensive path. The experiment must distinguish route quality, computational effort and wall time.

1. Prepare several connected maps at fixed sizes and record the seed for each one.
2. Run each strategy without animation. Count valid expansions and save the final cost before timing another trial.
3. Compare medians on the same maps and report unreachable cases separately. Inspect a map where the rankings disagree.

> [!WARNING]
> One easy open grid can exaggerate the benefit of a heuristic. Include corridors and dead ends that point toward the goal.

## Worked example

Run each method on the same seeded maps with drawing disabled. Report median duration, path cost and expansions.

## Try it

Repeat with dense walls and explain when a heuristic saves little work.

## Check your reasoning

Compare medians and dispersion on identical maps. A* can expand fewer nodes yet take longer on tiny grids because computing heuristics and managing priorities adds overhead.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Animate visited cells and the final path](../p2-16/README.md) · [Next — I solved 40 problems, including 10 of medium difficulty](../p2-18/README.md)
