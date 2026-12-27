# Chain rule

Phase 3 · Week 11: calculus and optimization

## Concept

The derivative of a composition multiplies the local sensitivities along the path. Parallel paths contribute by addition.

### Break a composite function into nodes

The chain rule accounts for the scale introduced by intermediate calculations. Treat each operation as a node storing its forward value and a local derivative.

1. For x=1 compute a=2x, b=a+1 and c=b². The stored values are 2,3,9.
2. Changing b by a tiny amount changes c about six times as much. The addition transfers the same derivative to a.
3. The multiplication by two doubles the effect again. A perturbation of 0.001 in x should increase c by approximately 0.012.

> [!WARNING]
> If x also flows into a second branch, add the contributions from both paths after applying each path’s local derivatives.

## Worked example

~~~math
\frac{dc}{dx}=\frac{dc}{db}\frac{db}{da}\frac{da}{dx}=2b\times 1\times 2
~~~

For z=(2x+1)², the outer derivative is twice the inner value and the inner derivative is 2. At x=1 the result is 12.

## Try it

Draw each intermediate value and propagate a unit gradient backward.

## Check your reasoning

The inner value is 3, the outer derivative is 6 and the inner derivative is 2. Multiplying by the upstream unit gradient yields 12.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Derivatives and partial derivatives](../p3-5/README.md) · [Next — Gradient, Jacobian, Hessian](../p3-7/README.md)
