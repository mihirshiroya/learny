# Uncertainty estimation and responsible AI

Phase 9 · Week 32: career

## Concept

Calibration compares stated probabilities with observed frequencies. Uncertainty can trigger review, but selective automation changes who receives service.

## Worked example

Among 100 predictions near 0.8, about 80 should be positive for a calibrated model. Check that pattern by relevant subgroup.

~~~python
scores = [.8, .8, .8, .8, .8]
outcomes = [1, 1, 1, 0, 1]
gap = abs(sum(scores)/len(scores) - sum(outcomes)/len(outcomes))
print(gap)  # One small bin cannot establish overall calibration
~~~

## Try it

Plot a reliability diagram and report coverage and error among accepted cases at two thresholds.

## Check your reasoning

A bin with mean prediction 0.8 and observed positive fraction 0.8 has zero empirical gap. This says little about other bins or groups. Report sample sizes and risk among accepted cases.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — ML system design practice](../p9-10/README.md) · [Next — Resume, portfolio and mock interviews](../p9-12/README.md)
