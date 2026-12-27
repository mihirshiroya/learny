# Activations, softmax, loss functions

Phase 6 · Week 20: neural networks

## Concept

Nonlinear activations let stacked layers express more than one affine map. Softmax normalizes exponentiated logits and cross-entropy rewards the target probability.

## Worked example

Equal logits for three classes yield probability 1/3 each and loss log(3). PyTorch CrossEntropyLoss expects raw logits.

~~~python
import numpy as np
z = np.array([1001., 1002., 1003.])
weights = np.exp(z-z.max())
probs = weights/weights.sum()
print(probs, -np.log(probs[2]))
~~~

## Try it

Subtract the largest logit before exponentiation and verify probabilities are unchanged for moderate inputs.

## Check your reasoning

Subtracting a shared constant multiplies numerator and denominator by the same factor. The probabilities stay unchanged. Applying softmax before a loss expecting logits would normalize twice.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Forward and backpropagation](../p6-2/README.md) · [Next — Tensors, autograd, datasets, data loaders](../p6-4/README.md)
