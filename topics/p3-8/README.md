# Gradient descent, SGD, convexity

Phase 3 · Week 11: calculus and optimization

## Concept

Gradient descent subtracts a scaled gradient. SGD estimates it from sampled rows. On a convex objective every local minimum is global, but large updates can still diverge.

## Worked example

For loss w², the update is w times (1−2η). A rate of 0.1 shrinks w, while 1.1 makes its magnitude grow.

~~~python
for rate in [0.1, 1.1]:
    w = 1.
    for step in range(10):
        w -= rate * 2*w
    print(rate, w*w)
~~~

## Try it

Plot ten iterations for each rate and identify oscillation.

## Check your reasoning

The multipliers are 0.8 and −1.2. A negative sign flips the iterate across zero and magnitude above one grows the loss. For this function convergence requires 0 < η < 1.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Gradient, Jacobian, Hessian](../p3-7/README.md) · [Next — Conditional probability and Bayes theorem](../p3-9/README.md)
