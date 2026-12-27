# Binary search

Phase 2 · Week 7: search and trees

## Concept

Binary search keeps a half-open interval of possible positions. If the midpoint is too small, discard it and everything before it.

### Why the search interval shrinks

A lower bound is the first index whose value is at least the target. Treat the length of the array as a possible answer so insertion beyond the end is natural.

1. For [1,4,4,8], search for 4 with lo=0 and hi=4. The midpoint is 2 and its value qualifies. Keep index 2 as an upper bound.
2. Now mid=1 also qualifies, so hi becomes 1. At mid=0 the value is too small and lo becomes 1.
3. Both boundaries meet at 1. Everything before it is smaller and the value there is the first qualifying one.

> [!WARNING]
> Updating lo to mid when the interval has length one can repeat the same state forever. The discarded midpoint must be excluded.

## Worked example

| Left | Right (exclusive) | Mid | Value | Next interval |
|---:|---:|---:|---:|---|
| 0 | 4 | 2 | 4 | [0, 2) |
| 0 | 2 | 1 | 4 | [0, 1) |
| 0 | 1 | 0 | 1 | [1, 1) |

The interval shrinks by at least half on each iteration. This takes O(log n) time on an array, with O(1) extra space because only three indices change.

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

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Implement lower_bound and test duplicates, an empty list and a target above the maximum.

## Check your reasoning

For an empty array return 0. For a target above every entry return len(a). At termination the insertion point separates strictly smaller values from values at least as large.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Stacks, queues, linked lists](../p2-4/README.md) · [Next — Sorting: merge, quick, counting](../p2-6/README.md)
