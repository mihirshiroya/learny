# Write a one-page problem statement and success metric

Phase 9 · Project: Capstone: end-to-end AI product (start planning in week 27)

## Concept

A problem statement names the user, decision, existing alternative and success threshold. Include a guardrail for undesirable trade-offs.

### Define success before training

A warehouse can inspect only 50 packages per shift. The project should help inspectors catch more damaged parcels within that limit.

1. Specify the decision point and list features known before inspection. Record how the existing team selects its fifty packages.
2. Define precision at 50 as the fraction of selected parcels that are damaged. Moving from eight to twelve discoveries raises it from 16% to 24%.
3. Set guardrails for response time and coverage across routes. Arrange independent random checks to estimate misses outside the selected group.

> [!WARNING]
> If labels exist only for inspected parcels, the historical data reflects earlier selection decisions. Treat uninspected outcomes as unknown.

## Worked example

Compare two rankings using a tiny fully labeled shift. Each letter identifies a parcel. Use a budget of three so you can verify each result by hand.

~~~python
damaged = {"A", "D", "E"}
def precision_at(ranking, k):
    if not 1 <= k <= len(ranking) or len(set(ranking)) != len(ranking):
        raise ValueError("Need enough distinct parcels")
    return len(damaged.intersection(ranking[:k])) / k

for ranking in ["ABCDE", "DAECB"]:
    print(ranking[:3], f"{precision_at(ranking, 3):.1%}")
~~~

~~~output
ABC 33.3%
DAE 100.0%
~~~

Both lists contain all damaged parcels. Only the ordering changes what the team discovers before time runs out.

A support assistant should reduce median lookup time while keeping unsupported answers below a predeclared limit on a held-out set.

## Try it

Specify the baseline collection method and a condition under which you would cancel deployment.

## Check your reasoning

A complete criterion names a measurement window, minimum sample size and acceptable trade-off. Include a stop condition such as excessive unsupported answers even if median time improves.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Read and summarise 2 research papers](../p9-13/README.md) · [Next — Build data pipeline, model or LLM layer, API and UI](../p9-15/README.md)
