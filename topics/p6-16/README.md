# Write a small neural network in NumPy first

Phase 6 · Project: Plant disease image classifier

## Concept

Manual differentiation reveals shape mistakes hidden by libraries. Store preactivations for activation derivatives and average the loss consistently.

### Compute gradients of two weight matrices

The example has a one-dimensional input, two hidden ReLU units and one output. The opposing initial weights let different units respond to negative and positive inputs.

1. Multiply the two-row input by the first weight matrix. ReLU removes negative values, producing hidden rows (0,0.5) and (0.5,0).
2. Both initial predictions are 0.05. For half mean squared loss, divide the residual by the batch size to get the upstream gradient.
3. Multiply by the transposed hidden states for the output gradient. Propagate through the original output weights and the ReLU mask before changing either matrix.

> [!WARNING]
> At a ReLU kink the derivative is not unique. Choose a test point away from zero for numerical gradient checks.

## Worked example

For X shaped (B,D) and upstream gradient (B,H), X.T @ gradient gives a (D,H) weight gradient.

~~~python
import numpy as np
x = np.array([[-1.], [1.]])
y = np.array([[0.], [1.]])
w1 = np.array([[.5, -.5]])
w2 = np.array([[.1], [.1]])
for _ in range(100):
    hidden = np.maximum(x @ w1, 0)
    delta = (hidden @ w2 - y) / len(x)
    grad1 = x.T @ ((delta @ w2.T) * (hidden > 0))
    grad2 = hidden.T @ delta
    w1 -= .1 * grad1
    w2 -= .1 * grad2
print(np.maximum(x @ w1, 0) @ w2)
~~~

~~~output
[[0.01440044]
 [0.99970496]]
~~~

Small numerical differences can occur across package versions and hardware.

## Try it

Implement a two-layer ReLU network and check three weights against central differences away from zero.

## Check your reasoning

The first weight gradient has shape (D,H). Use the original second-layer weights when propagating upstream. Updating them first computes gradients at inconsistent parameter values.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Awareness of TensorFlow / Keras](../p6-15/README.md) · [Next — Train a CNN baseline in PyTorch](../p6-17/README.md)
