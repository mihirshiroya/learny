# Derivatives and partial derivatives

Phase 3 · Week 11: calculus and optimization

## Concept

A derivative measures local sensitivity. A partial derivative changes one coordinate while holding the others fixed.

### Estimate sensitivity by perturbation

Suppose a loss depends on two adjustable parameters. A central difference measures how the output changes on either side of the current point, canceling some curvature error.

1. For x=3 and y=2, evaluate the function at x=3.01 and x=2.99. The outputs are 18.1202 and 17.8802.
2. Their difference is 0.24 across a total width of 0.02. The estimated slope is 12.
3. Keeping x fixed and changing y measures another direction. The slope is x squared, which is 9.

> [!WARNING]
> Moving both coordinates at once measures a directional change. It cannot isolate the effect of either parameter.

## Worked example

~~~math
\frac{\partial f}{\partial x}\approx\frac{f(x+h,y)-f(x-h,y)}{2h}
~~~

For f(x,y)=x²y at (3,2), the x partial is 2xy=12 and the y partial is x²=9.

~~~python
def f(x, y):
    return x*x*y

h = 0.001
dx = (f(3+h, 2) - f(3-h, 2)) / (2*h)
assert abs(dx - 12) < 1e-8
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Check both with central differences using step sizes 0.01 and 0.001.

## Check your reasoning

The partials are 12 and 9. Smaller steps reduce truncation error until subtracting nearly equal machine numbers loses precision. Agreement over several step sizes is stronger evidence.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Eigenvalues, eigenvectors, SVD](../p3-4/README.md) · [Next — Chain rule](../p3-6/README.md)
