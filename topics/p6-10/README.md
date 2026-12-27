# Data augmentation and transfer learning

Phase 6 · Week 22: convolutional networks

## Concept

Augmentation samples label-preserving transformations. Transfer learning reuses a pretrained representation before adapting it to the target task.

### Decide which variations to teach

A model should learn that certain image changes leave the class unchanged. Pick transformations that resemble variation expected at prediction time.

1. For a leaf classifier consider gentle rotations and brightness changes. Compare transformed images with the originals to ensure symptoms remain visible.
2. Start with a pretrained backbone and its expected resize and normalization settings. Freeze the feature extractor and train a fresh classifier.
3. Unfreeze selected layers and fine-tune at a lower rate. Compare on the same held-out plant IDs to isolate the effect.

> [!WARNING]
> Split before generating augmented copies. A rotated copy of a validation example in the training set makes the score optimistic.

## Worked example

A horizontal flip can preserve a leaf label but reverse written text. Use augmentation only in training and retain expected normalization.

## Try it

Freeze a backbone, train a new head and then unfreeze a late block at a lower learning rate.

## Check your reasoning

Compare the same held-out examples under identical evaluation transforms. Label-changing transformations harm supervision, and performing random training augmentations during validation adds noise to comparisons.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — ResNet and modern architectures](../p6-9/README.md) · [Next — RNN, LSTM, GRU](../p6-11/README.md)
