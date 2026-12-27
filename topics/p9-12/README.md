# Resume, portfolio and mock interviews

Phase 9 · Week 32: career

## Concept

A technical portfolio demonstrates ownership through reproducible decisions. Explain the baseline, constraint, intervention and measured trade-off.

### Turn an experiment into a resume bullet

A candidate writes that they improved a classifier. An interviewer needs to understand the starting point, intervention and evidence.

1. Describe a baseline that found 60 of 100 urgent tickets at a fixed review capacity. State whether the evaluation was offline.
2. Explain the change, such as adding character features for misspellings. The revised model finds 73 urgent tickets under the same constraint.
3. Report a 13 percentage point recall gain and link the reproducible comparison. Prepare a misclassified example for the interview.

> [!WARNING]
> Offline recall cannot establish hours saved in production. Keep measured outcomes separate from projected impact.

## Worked example

A result like “reduced p95 from 420 to 260 ms on 5000 fixed queries with unchanged recall” is verifiable when tied to a benchmark.

## Try it

Prepare a two-minute walkthrough and a deeper answer about a rejected alternative. Use only measured results.

## Check your reasoning

A credible answer includes the machine, workload, warm-up, baseline and quality guardrail. If asked to repeat the benchmark, you should be able to identify the script and data version.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Uncertainty estimation and responsible AI](../p9-11/README.md) · [Next — Read and summarise 2 research papers](../p9-13/README.md)
