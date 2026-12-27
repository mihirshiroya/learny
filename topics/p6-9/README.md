# ResNet and modern architectures

Phase 6 · Week 22: convolutional networks

## Concept

Residual blocks add a learned correction to a shortcut. The identity path provides a direct route for gradients when dimensions agree.

## Worked example

For y=x+F(x), setting F to zero preserves the input. Changing channel count may require a projected shortcut.

## Try it

Compare an ordinary and residual stack at equal depth and inspect gradient norms.

## Check your reasoning

If F is zero, the identity shortcut gives y=x and a direct derivative of one. If spatial resolution changes, the shortcut must downsample consistently before elementwise addition.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Convolution and pooling](../p6-8/README.md) · [Next — Data augmentation and transfer learning](../p6-10/README.md)
