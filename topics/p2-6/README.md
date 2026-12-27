# Sorting: merge, quick, counting

Phase 2 · Week 7: search and trees

## Concept

Merge sort combines sorted halves in predictable O(n log n) time. Quicksort partitions around pivots and can degrade to quadratic time. Counting sort trades memory for a small key range.

## Worked example

For exam scores 0–100, count 101 bins and emit each score by frequency. Sparse billion-scale IDs make that wasteful.

~~~python
counts = [0] * 101
for score in [90, 2, 90, 7]:
    counts[score] += 1
ordered = [s for s, n in enumerate(counts) for _ in range(n)]
assert ordered == [2, 7, 90, 90]
~~~

## Try it

Compare memory for a million scores and a million arbitrary IDs.

## Check your reasoning

A dense array of 101 counters is compact. Indexing a billion possible keys allocates a billion slots even if most are empty. Use a sparse dictionary or comparison sort instead.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Binary search](../p2-5/README.md) · [Next — Trees, binary search trees, traversals](../p2-7/README.md)
