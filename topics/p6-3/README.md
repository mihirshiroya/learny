# Activations, softmax, loss functions

Phase 6 · Week 20: neural networks

## Concept

Nonlinear activations let stacked layers express more than one affine map. Softmax normalizes exponentiated logits and cross-entropy rewards the target probability.

### Compute softmax without overflow

A classifier may emit scores around a thousand even though the differences between them are small. Direct exponentiation can exceed the largest representable number.

1. For scores 1001,1002,1003 subtract the largest score to obtain −2,−1,0.
2. Exponentiation gives roughly 0.135,0.368,1. Divide each by their sum to obtain a probability distribution.
3. For target class index 2, the loss is the negative logarithm of approximately 0.665, which is about 0.408.

> [!WARNING]
> Subtract the maximum separately for each example. Normalizing across the batch would make one person’s probability depend on unrelated rows.

## Worked example

~~~math
p_i=\frac{\exp(z_i-m)}{\sum_j\exp(z_j-m)},\qquad m=\max_j z_j
~~~

Equal logits for three classes yield probability 1/3 each and loss log(3). PyTorch CrossEntropyLoss expects raw logits.

~~~python
import numpy as np
z = np.array([1001., 1002., 1003.])
weights = np.exp(z-z.max())
probs = weights/weights.sum()
print(probs, -np.log(probs[2]))
~~~

~~~output
[0.09003057 0.24472847 0.66524096] 0.40760596444438046
~~~

## Try it

Subtract the largest logit before exponentiation and verify probabilities are unchanged for moderate inputs.

## Check your reasoning

Subtracting a shared constant multiplies numerator and denominator by the same factor. The probabilities stay unchanged. Applying softmax before a loss expecting logits would normalize twice.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Forward and backpropagation](../p6-2/README.md) · [Next — Tensors, autograd, datasets, data loaders](../p6-4/README.md)
