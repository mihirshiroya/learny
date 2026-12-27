# Greedy and dynamic programming

Phase 2 · Week 8: graphs and strategy

## Concept

Greedy algorithms commit to a local choice and need a proof that it preserves an optimum. Dynamic programming caches answers to repeated subproblems.

### Build an answer from smaller amounts

Let dp[n] be the fewest coins needed to reach n. Once you choose a last coin c, the preceding amount must be n−c and its optimal answer is already known.

1. The base case dp[0]=0 requires no coins. Amounts 1 and 2 require one and two pennies.
2. At amount 3 a single three beats three pennies. At 4 the four coin wins.
3. At 6 compare a penny after 5, a three after 3 and a four after 2. Their costs are 3,2,3. The middle choice wins.

> [!WARNING]
> If coin 1 is unavailable some amounts may be unreachable. Initialize those states to infinity and check before reconstructing a solution.

## Worked example

For coins 1,3,4 and target 6, greedy uses 4+1+1. The optimum is 3+3. Minimize one plus the best remainder.

~~~python
coins = [1, 3, 4]
dp = [0]
for n in range(1, 7):
    dp.append(1 + min(dp[n-c] for c in coins if c <= n))
assert dp[6] == 2
print(dp)
~~~

~~~output
[0, 1, 2, 1, 1, 2, 2]
~~~

## Try it

Fill a table from 0 to 6 and recover the selected coins.

## Check your reasoning

Minimum counts from zero through six are 0,1,2,1,1,2,2. At six choose a three and repeat at three. Store parent choices if you need the actual coins.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Recursion and backtracking](../p2-11/README.md) · [Next — Discrete maths: sets, logic, counting](../p2-13/README.md)
