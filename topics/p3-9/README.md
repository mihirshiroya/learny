# Conditional probability and Bayes theorem

Phase 3 · Week 12: probability and statistics

## Concept

Bayes combines a prior with the likelihood of evidence and normalizes across possible causes. Rare events can remain unlikely after a positive signal.

### Reverse a conditional probability

A fraud alert can be sensitive while producing many false alarms. To estimate the chance of fraud after an alert, count the alerted population first.

1. Among 1000 payments, suppose 10 are fraudulent and all 10 trigger alerts.
2. Of the remaining 990 transactions a 10% false alarm rate produces 99 additional alerts.
3. The review queue holds 109 transactions and only 10 are fraud. Dividing by 109 answers the question a reviewer actually faces.

> [!WARNING]
> The denominator changes when you reverse a conditional. Sensitivity uses the number of fraudulent cases while precision uses the number of alerts.

## Worked example

~~~math
P(F\mid A)=\frac{P(A\mid F)P(F)}{P(A\mid F)P(F)+P(A\mid \neg F)P(\neg F)}
~~~

| Actual class | Alert | No alert | Total |
|---|---:|---:|---:|
| Fraud | 10 | 0 | 10 |
| Legitimate | 99 | 891 | 990 |
| Total | 109 | 891 | 1000 |

Of 1000 cases, 10 positives all trigger an alert. If 99 negatives also trigger it, only 10/109 alerts are true positives.

~~~python
prior, sensitivity, false_alarm = 0.01, 1, 0.1
hit = prior * sensitivity
posterior = hit / (hit + (1-prior)*false_alarm)
assert round(posterior, 3) == 0.092
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Double prevalence while keeping conditional rates fixed and recompute precision.

## Check your reasoning

At 2% prevalence among 1000, expect 20 true alerts and 98 false alerts. The posterior rises to 20/118, roughly 16.95%, even though sensitivity and specificity stay fixed.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Gradient descent, SGD, convexity](../p3-8/README.md) · [Next — Random variables and distributions](../p3-10/README.md)
