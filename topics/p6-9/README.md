# ResNet and modern architectures

Phase 6 · Week 22: convolutional networks

## Concept

Residual blocks add a learned correction to a shortcut. The identity path provides a direct route for gradients when dimensions agree.

### Follow a shortcut through a block

A residual network can learn to adjust a representation instead of constructing a replacement at every layer. A shortcut makes the unchanged input immediately accessible.

1. Let x=(2,−1) and the residual branch return (0.1,0.4). Addition produces (2.1,−0.6).
2. During differentiation the shortcut contributes an identity term alongside the derivative of the learned correction.
3. If the block changes from 32 to 64 channels, a projection such as a 1×1 convolution can adapt the shortcut before addition.

> [!WARNING]
> Residual addition requires compatible dimensions. Broadcasting a single channel accidentally may run successfully while implementing the wrong architecture.

## Worked example

For y=x+F(x), setting F to zero preserves the input. Changing channel count may require a projected shortcut.

## Try it

Compare an ordinary and residual stack at equal depth and inspect gradient norms.

## Check your reasoning

If F is zero, the identity shortcut gives y=x and a direct derivative of one. If spatial resolution changes, the shortcut must downsample consistently before elementwise addition.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Convolution and pooling](../p6-8/README.md) · [Next — Data augmentation and transfer learning](../p6-10/README.md)
