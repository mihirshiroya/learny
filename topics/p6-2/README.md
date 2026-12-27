# Forward and backpropagation

Phase 6 · Week 20: neural networks

## Concept

Forward evaluation stores intermediate values. Reverse-mode differentiation propagates derivatives from one scalar loss to many parameters while accumulating contributions from shared paths.

## Worked example

For z=wx and L=z², dL/dw=2zx. With w=3 and x=2 the derivative is 24.

~~~python
w, x = 3., 2.
z = w*x
grad = 2*z*x
assert grad == 24
print((w*x)**2, ((w-.01*grad)*x)**2)
~~~

## Try it

Draw the graph and compare your derivative with an autograd result.

## Check your reasoning

The gradient is 24. A step of 0.01 moves the weight from 3 to 2.76 and lowers loss from 36 to about 30.47. Check sign as well as magnitude.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Perceptron and multilayer perceptron](../p6-1/README.md) · [Next — Activations, softmax, loss functions](../p6-3/README.md)
