# Vanishing gradients, initialization

Phase 6 · Week 21: PyTorch and training

## Concept

Repeated multiplication by small derivatives attenuates gradients in early layers. Initialization aims to preserve signal scale across depth.

## Worked example

The sigmoid derivative is at most 0.25. Ten such factors alone shrink a signal below one millionth. He initialization accounts for ReLU gating.

## Try it

Plot activation variance and gradient norms by layer before training.

## Check your reasoning

The derivative product is at most 0.25 raised to ten, about 9.54×10⁻⁷, before weight factors. Look for systematic decay with depth rather than one small layer gradient.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — SGD, momentum, Adam, learning-rate schedules](../p6-5/README.md) · [Next — Dropout, batch norm, early stopping](../p6-7/README.md)
