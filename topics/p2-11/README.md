# Recursion and backtracking

Phase 2 · Week 8: graphs and strategy

## Concept

Backtracking enumerates choices while maintaining a valid partial solution. Undo each choice before exploring its sibling.

## Worked example

For permutations of AB, choose A then B, record AB, undo both, then start with B. Copy mutable paths when storing results.

~~~python
def arrangements(rest, prefix=""):
    if not rest:
        yield prefix
    for i, ch in enumerate(rest):
        if not prefix.endswith(ch):
            yield from arrangements(rest[:i] + rest[i+1:], prefix + ch)

assert set(arrangements("AAB")) == {"ABA"}
~~~

## Try it

Generate arrangements with no adjacent equal letters and count pruned branches.

## Check your reasoning

AAB has one unique valid arrangement, ABA. Equal letters at different indices can produce duplicate paths. Keep a per-depth set of already-tried letters to avoid redundant work.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Dijkstra and A*](../p2-10/README.md) · [Next — Greedy and dynamic programming](../p2-12/README.md)
