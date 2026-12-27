# Data leakage and bias awareness

Phase 4 · Week 15: cleaning and EDA

## Concept

Leakage exposes information unavailable at prediction time. Selection bias arises when the observed population systematically differs from the target.

### Reconstruct a prediction in historical time

For a delivery prediction made at checkout, the training row must contain exactly what that system could have observed at checkout.

1. List each candidate feature with event time and ingestion time. A field becomes usable only when both are early enough.
2. Replace lifetime aggregates with rolling values computed from earlier events. Exclude labels and updates recorded after the decision.
3. Compare performance on later months and on customers absent from the original training population.

> [!WARNING]
> A feature can leak outcomes through missingness alone. Whether a later form exists may already reveal how the transaction ended.

## Worked example

Final refund status can predict failed deliveries only because it arrives later. A survey of app users excludes nonusers.

## Try it

Timestamp every feature and describe one population missing from the sample.

## Check your reasoning

Write down the instant of prediction and discard features created later. Performance on surveyed users cannot support a claim about excluded nonusers without additional sampling evidence.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Exploratory data analysis](../p4-10/README.md) · [Next — Pick a public dataset with 100k+ rows](../p4-12/README.md)
