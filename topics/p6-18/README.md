# Improve it with transfer learning

Phase 6 · Project: Plant disease image classifier

## Concept

A pretrained backbone can improve sample efficiency. Hold the split and evaluation transforms constant to attribute gains to transfer.

## Worked example

Replace the final classifier of a pretrained ResNet with one output per disease class. Compare frozen and fine-tuned variants.

## Try it

Measure whether the smallest class improves and report added compute.

## Check your reasoning

Preserve the exact evaluation set and compare per-class recall. A weighted average can increase even while the rarest class gets worse. Include a confusion matrix and elapsed training time.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Train a CNN baseline in PyTorch](../p6-17/README.md) · [Next — Analyse errors with a confusion matrix](../p6-19/README.md)
