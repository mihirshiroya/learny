# I can derive the gradient of mean squared error by hand

Phase 3 · Exit test

## Concept

Mean squared error averages squared residuals. Differentiating each term contributes twice the residual times the feature.

## Worked example

For prediction wx and target y, the derivative is 2x(wx−y). At x=2, y=3 and w=1 the derivative is −4.

## Try it

Average across a batch and compare to the central difference of its loss.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Simulation that shows the central limit theorem](../p3-17/README.md) · [Next — I can explain eigenvectors and Bayes theorem in plain words](../p3-19/README.md)
