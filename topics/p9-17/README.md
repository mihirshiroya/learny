# Add tests, evaluation and monitoring

Phase 9 · Project: Capstone: end-to-end AI product (start planning in week 27)

## Concept

Unit tests validate deterministic contracts. Evaluation measures statistical behavior. Monitoring detects changes after release. Each layer catches different failures.

### Separate three kinds of checks

A delivery estimator may return valid JSON and still be hours late. Each layer of testing should detect a different failure.

1. Unit tests verify that durations are nonnegative and conversion from seconds to minutes happens exactly once.
2. Offline evaluation compares absolute error with the baseline on later dates. Check rural routes separately to uncover localized regressions.
3. In production track request errors immediately and join predictions to actual delivery times when available. Assign a response owner for each alert.

> [!WARNING]
> Completed orders arrive in the labels first. Evaluating a recent window too early systematically omits slow deliveries.

## Worked example

A preprocessing test can pass while minority recall drops. A release gate checks held-out subgroup performance and production monitoring checks input shifts.

~~~python
def release_ok(recall, p95_ms, schema_ok):
    return schema_ok and recall >= .85 and p95_ms < 300

assert release_ok(.9, 250, True)
assert not release_ok(.91, 301, True)
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Create one failing fixture per layer and write a response plan for each alert.

## Check your reasoning

The example gate blocks a p95 of 301 even with good recall. Test exact equality at each threshold and document whether equality is acceptable. Keep deterministic schema failures separate from metric alerts.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Containerize and deploy with CI/CD](../p9-16/README.md) · [Next — Publish a README, architecture diagram and demo video](../p9-18/README.md)
