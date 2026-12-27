# I solved 40 problems, including 10 of medium difficulty

Phase 2 · Exit test

## Concept

Practice transfer by labeling the invariant before writing code. Re-solving from memory tests whether a pattern generalizes.

### Turn a missed problem into a new exercise

Suppose you solved an exact-match binary search but failed to find the first duplicate. The missing idea is the invariant about the boundary on equality.

1. Record a counterexample such as [1,4,4,4,8] and the expected answer 1.
2. Write down why returning the first matching midpoint can return 2 instead.
3. Solve a new variant asking for the first value strictly greater than 4. The correct answer becomes index 4.

> [!WARNING]
> Record the transfer rule you learned. Repeating the same input can reward memorizing the trace rather than understanding the boundary.

## Worked example

Group forty problems by technique and reserve ten medium problems for unseen variants. Log failed assumptions alongside fixes.

## Try it

Revisit one missed problem after a week and solve it with a different input representation.

## Check your reasoning

Count a problem as mastered when you can reproduce the invariant, construct an edge case and solve a changed version without the original solution.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Compare run time and nodes visited](../p2-17/README.md) · [Next — I can state the complexity of each algorithm I used](../p2-19/README.md)
