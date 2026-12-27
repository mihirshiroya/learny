# Tensors, autograd, datasets, data loaders

Phase 6 · Week 21: PyTorch and training

## Concept

A tensor has shape, dtype and device. A Dataset maps an index to an example. A DataLoader batches examples. Autograd records differentiable operations on tracked tensors.

## Worked example

An image batch shaped (32,3,64,64) contains 32 RGB images. A classifier returns (32,C) logits for C classes.

~~~python
import torch
from torch.utils.data import DataLoader, TensorDataset
x = torch.arange(12.).reshape(4, 3)
loader = DataLoader(TensorDataset(x, x.sum(dim=1)), batch_size=2)
w = torch.zeros(3, requires_grad=True)
for features, target in loader:
    loss = (features @ w - target).square().mean()
    loss.backward()
    print(w.grad)
    w.grad = None
~~~

## Try it

Print a batch and target shape. Backpropagate one loss and inspect parameter gradient norms.

## Check your reasoning

For C classes use floating logits shaped (B,C) and integer class indices shaped (B). Look for gradients that are missing, nonfinite or unexpectedly zero in a layer intended to learn.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Activations, softmax, loss functions](../p6-3/README.md) · [Next — SGD, momentum, Adam, learning-rate schedules](../p6-5/README.md)
