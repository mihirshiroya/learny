# Chain rule

Phase 3 · Week 11: calculus and optimization

## Concept

The derivative of a composition multiplies the local sensitivities along the path. Parallel paths contribute by addition.

## Worked example

For z=(2x+1)², the outer derivative is twice the inner value and the inner derivative is 2. At x=1 the result is 12.

## Try it

Draw each intermediate value and propagate a unit gradient backward.

## Check your reasoning

The inner value is 3, the outer derivative is 6 and the inner derivative is 2. Multiplying by the upstream unit gradient yields 12.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Derivatives and partial derivatives](../p3-5/README.md) · [Next — Gradient, Jacobian, Hessian](../p3-7/README.md)
