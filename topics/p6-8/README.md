# Convolution and pooling

Phase 6 · Week 22: convolutional networks

## Concept

Convolution shares a local filter across spatial positions. Pooling reduces resolution and sensitivity to small translations at a cost in spatial detail.

## Worked example

A 3×3 kernel on a 5×5 input with stride one and no padding gives a 3×3 output. Padding one preserves width.

~~~python
import numpy as np
from numpy.lib.stride_tricks import sliding_window_view
image = np.arange(25).reshape(5, 5)
patches = sliding_window_view(image, (3, 3))
blur = patches.mean(axis=(-1, -2))
assert blur.shape == (3, 3)
print(blur)
~~~

## Try it

Compute shapes after a stride-two pooling layer and count parameters for three input channels.

## Check your reasoning

A 2×2 stride-two pool without padding reduces a 3×3 map to 1×1. Each 3×3 filter with three channels has 27 weights and one optional bias.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Dropout, batch norm, early stopping](../p6-7/README.md) · [Next — ResNet and modern architectures](../p6-9/README.md)
