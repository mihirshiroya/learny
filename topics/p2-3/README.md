# Two pointers, sliding window

Phase 2 · Week 6: linear structures

## Concept

Pointers move monotonically when an invariant rules out discarded choices. A sliding window updates an aggregate as elements enter and leave.

### Maintain a window invariant

A streaming dashboard needs the busiest consecutive pair of hours. Recomputing every sum rereads values shared by adjacent windows.

1. For [2,1,5,1] the first window is [2,1]. Its sum and current best are both 3.
2. Slide right. Remove 2 and add 5, giving 6. Save that as the best so far.
3. Remove 1 and add 1. The sum stays at 6. Retaining the earliest index gives a deterministic tie rule.

> [!WARNING]
> For variable-width windows, shrinking after a sum threshold generally assumes nonnegative inputs. Negative values break that monotonic reasoning.

## Worked example

For [2,1,5,1] and width two, update 3 to 6 by subtracting 2 and adding 5. The last sum is also 6.

~~~python
def max_pair(xs):
    current = best = xs[0] + xs[1]
    for i in range(2, len(xs)):
        current += xs[i] - xs[i-2]
        best = max(best, current)
    return best

assert max_pair([-5, -2, -1]) == -3
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Find the best window with all negative values. Explain why initializing the maximum to zero fails.

## Check your reasoning

For [−5,−2,−1] the best pair sums to −3. Initialize with the first valid window and reject a width larger than the input. Each shift adds and removes one value.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Arrays, strings, hashing](../p2-2/README.md) · [Next — Stacks, queues, linked lists](../p2-4/README.md)
