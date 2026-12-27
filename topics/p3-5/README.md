# Derivatives and partial derivatives

Phase 3 · Week 11: calculus and optimization

## Concept

A derivative measures local sensitivity. A partial derivative changes one coordinate while holding the others fixed.

## Worked example

For f(x,y)=x²y at (3,2), the x partial is 2xy=12 and the y partial is x²=9.

~~~python
def f(x, y):
    return x*x*y

h = 0.001
dx = (f(3+h, 2) - f(3-h, 2)) / (2*h)
assert abs(dx - 12) < 1e-8
~~~

## Try it

Check both with central differences using step sizes 0.01 and 0.001.

## Check your reasoning

The partials are 12 and 9. Smaller steps reduce truncation error until subtracting nearly equal machine numbers loses precision. Agreement over several step sizes is stronger evidence.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Eigenvalues, eigenvectors, SVD](../p3-4/README.md) · [Next — Chain rule](../p3-6/README.md)
