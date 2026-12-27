# Read and summarise 2 research papers

Phase 9 · Week 32: career

## Concept

Reading a paper critically means separating its claim from the experimental setup. Look for baseline quality, ablations, data overlap and uncertainty.

### Compare two papers fairly

Paper A reports 91% accuracy and paper B reports 94%. The first uses a chronological split while the second randomly divides records.

1. Write one sentence per paper identifying its hypothesis, proposed mechanism and comparison baseline.
2. List evaluation population, preprocessing, split, compute and metric side by side. Check whether repeated people can span both sets.
3. Propose a replication using the same chronological cutoff. Remove one new component at a time to test which change contributes.

> [!WARNING]
> The three-point difference combines method and evaluation changes. An abstract rarely contains enough detail to isolate those effects.

## Worked example

Two papers reporting accuracy on different splits cannot be ranked from their headline numbers. Compare assumptions before metrics.

## Try it

Summarize each paper in five sentences and propose a small reproduction of one central claim.

## Check your reasoning

Look for a controlled ablation that changes one factor and holds evaluation constant. Distinguish a result reported by the authors from one you independently reproduced.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Resume, portfolio and mock interviews](../p9-12/README.md) · [Next — Write a one-page problem statement and success metric](../p9-14/README.md)
