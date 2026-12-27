# Recursion and backtracking

Phase 2 · Week 8: graphs and strategy

## Concept

Backtracking enumerates choices while maintaining a valid partial solution. Undo each choice before exploring its sibling.

### Restore state after a failed choice

Backtracking is depth-first exploration of a decision tree. A prefix represents decisions already made and a remainder represents the available choices.

1. With AAB, start with A. Trying a second A violates the adjacency rule, so skip that branch.
2. Choose B instead and complete ABA. Return to the previous state to try other possibilities.
3. Start with B and only AA remains. This subtree cannot complete and yields no result.

> [!WARNING]
> Passing new strings restores parent state automatically. With one mutable list, remove the last appended element when returning.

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

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Generate arrangements with no adjacent equal letters and count pruned branches.

## Check your reasoning

AAB has one unique valid arrangement, ABA. Equal letters at different indices can produce duplicate paths. Keep a per-depth set of already-tried letters to avoid redundant work.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Dijkstra and A*](../p2-10/README.md) · [Next — Greedy and dynamic programming](../p2-12/README.md)
