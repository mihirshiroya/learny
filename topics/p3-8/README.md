# Gradient descent, SGD, convexity

Phase 3 · Week 11: calculus and optimization

## Concept

Gradient descent subtracts a scaled gradient. SGD estimates it from sampled rows. On a convex objective every local minimum is global, but large updates can still diverge.

### Follow one optimizer update

Consider a one-parameter model with a minimum at zero. The derivative points toward the fastest local increase, so descending means subtracting a multiple of it.

1. Start at w=3. For squared loss the gradient is 6. A rate of 0.1 gives w=2.4.
2. The next gradient is 4.8. The new weight becomes 1.92 and its loss is about 3.69, down from 9.
3. A minibatch estimates this gradient using fewer examples. Its noise can temporarily increase loss even when long-run progress is good.

> [!WARNING]
> Convexity helps identify the optimum but cannot compensate for an unstable update rule or incorrect gradient sign.

## Worked example

~~~math
w_{t+1}=w_t-\eta\nabla L(w_t)=(1-2\eta)w_t
~~~

For loss w², the update is w times (1−2η). A rate of 0.1 shrinks w, while 1.1 makes its magnitude grow.

~~~python
for rate in [0.1, 1.1]:
    w = 1.
    for step in range(10):
        w -= rate * 2*w
    print(rate, w*w)
~~~

~~~output
0.1 0.011529215046068476
1.1 38.33759992447484
~~~

## Try it

Plot ten iterations for each rate and identify oscillation.

## Check your reasoning

The multipliers are 0.8 and −1.2. A negative sign flips the iterate across zero and magnitude above one grows the loss. For this function convergence requires 0 < η < 1.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Gradient, Jacobian, Hessian](../p3-7/README.md) · [Next — Conditional probability and Bayes theorem](../p3-9/README.md)
