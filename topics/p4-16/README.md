# I can clean an unfamiliar dataset and defend each decision

Phase 4 · Exit test

## Concept

Defensible cleaning makes assumptions, alternatives and their consequences visible. Preserve an audit table of affected records.

### Defend a cleaning decision with sensitivity analysis

Suppose journey duration has a long tail. The question is whether your conclusion depends on an arbitrary cutoff.

1. Compare unfiltered duration, a cap based on documented service hours and a percentile-based cap. Count affected rows by region.
2. Calculate both median and mean after each rule. Identify which regions change rank.
3. If the recommendation changes, present both plausible outcomes and request evidence about extreme trips before making a firm claim.

> [!WARNING]
> A rule based on the full dataset can leak future statistics into a model. Fit learned thresholds on the training partition only.

## Worked example

Report how median journey time changes under three plausible duration caps and justify one using operational constraints.

## Try it

Give a peer a new data file and your rules. Compare disagreements at the row level.

## Check your reasoning

A strong defense quantifies sensitivity to alternative rules. If the conclusion reverses under another reasonable rule, report that uncertainty prominently and gather more evidence.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Publish a notebook with charts and conclusions](../p4-15/README.md) · [Next — ML workflow, train / validation / test split](../p5-1/README.md)
