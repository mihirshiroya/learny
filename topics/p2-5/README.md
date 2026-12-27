# Binary search

Phase 2 · Week 7: search and trees

## Concept

Binary search keeps a half-open interval of possible positions. If the midpoint is too small, discard it and everything before it.

## Worked example

The first position at least 4 in [1,4,4,8] is index 1. Moving the upper bound to mid on equality retains earlier matches.

~~~python
def lower_bound(a, target):
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo

assert lower_bound([1, 4, 4, 8], 4) == 1
assert lower_bound([], 5) == 0
~~~

## Try it

Implement lower_bound and test duplicates, an empty list and a target above the maximum.

## Check your reasoning

For an empty array return 0. For a target above every entry return len(a). At termination the insertion point separates strictly smaller values from values at least as large.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Stacks, queues, linked lists](../p2-4/README.md) · [Next — Sorting: merge, quick, counting](../p2-6/README.md)
