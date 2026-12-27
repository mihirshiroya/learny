# Discrete maths: sets, logic, counting

Phase 2 · Week 8: graphs and strategy

## Concept

Sets describe membership, predicates express constraints and counting measures the search space. Overlapping groups require inclusion-exclusion.

### Avoid double counting

Adding group sizes counts the intersection twice. Draw three disjoint regions before selecting an operation.

1. For twelve Python learners and five in both, Python alone contains seven.
2. SQL alone contains eight minus five, giving three. The overlap contains five.
3. The union is 7+5+3=15 while exactly one course is 7+3=10. The intersection cancels entirely in the second calculation.

> [!WARNING]
> Counting people who know neither language also requires the total population. The two group sizes cannot determine it alone.

## Worked example

If 12 learners know Python, 8 know SQL and 5 know both, the union has 12+8−5=15 learners.

~~~python
python_users, sql_users = set(range(12)), set(range(7, 15))
assert len(python_users.union(sql_users)) == 15
assert len(python_users ^ sql_users) == 10
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Count those knowing exactly one language and verify by constructing two sets.

## Check your reasoning

Seven know only Python and three know only SQL. The symmetric difference has ten members. Adding the intersection back once recovers the union of fifteen.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Greedy and dynamic programming](../p2-12/README.md) · [Next — Grid map with walls and weights](../p2-14/README.md)
