# Big-O time and space

Phase 2 · Week 6: linear structures

## Concept

Growth rates describe how work changes with input size. Count dominant operations and separately account for extra storage.

### Compare two duplicate detectors

With a list of attendance IDs you need to detect repetition. The fastest choice depends on how much extra storage you can spend.

1. A nested scan of four distinct IDs compares the first with three, the second with two and the third with one.
2. A seen set checks membership before inserting each ID. Finding a duplicate permits an immediate return.
3. For all distinct input the set makes n lookups and n insertions on average. The pair scan still performs n(n−1)/2 comparisons.

> [!WARNING]
> Always describe worst-case input and additional storage separately. An early return can make a slow algorithm look fast on convenient data.

## Worked example

Checking every unordered pair takes n(n−1)/2 comparisons. Doubling n roughly quadruples work, while a single scan doubles.

## Try it

Measure n=100 and n=200. Explain why an allocation can change space without changing the time class.

## Check your reasoning

For 100 items there are 4950 unordered pairs. For 200 there are 19900. Accumulating a count needs constant auxiliary space while storing each pair uses quadratic space.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — I can explain list vs dictionary and when to use a class](../p1-22/README.md) · [Next — Arrays, strings, hashing](../p2-2/README.md)
