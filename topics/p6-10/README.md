# Data augmentation and transfer learning

Phase 6 · Week 22: convolutional networks

## Concept

Augmentation samples label-preserving transformations. Transfer learning reuses a pretrained representation before adapting it to the target task.

## Worked example

A horizontal flip can preserve a leaf label but reverse written text. Use augmentation only in training and retain expected normalization.

## Try it

Freeze a backbone, train a new head and then unfreeze a late block at a lower learning rate.

## Check your reasoning

Compare the same held-out examples under identical evaluation transforms. Label-changing transformations harm supervision, and performing random training augmentations during validation adds noise to comparisons.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — ResNet and modern architectures](../p6-9/README.md) · [Next — RNN, LSTM, GRU](../p6-11/README.md)
