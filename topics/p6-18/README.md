# Improve it with transfer learning

Phase 6 · Project: Plant disease image classifier

## Concept

A pretrained backbone can improve sample efficiency. Hold the split and evaluation transforms constant to attribute gains to transfer.

### Isolate the gain from pretraining

A useful comparison controls image resolution, data splits and evaluation budget. Changing all of them at once prevents a clear explanation of the improvement.

1. Train the small baseline and store predictions for every validation image, including its plant ID.
2. Train the replacement head on frozen pretrained features under the same evaluation protocol. Compare per-class recall for both models.
3. Fine-tune the last block and test whether the extra compute improves difficult classes. Report uncertainty across runs or held-out plants.

> [!WARNING]
> Freezing gradients does not automatically freeze running statistics. Check the mode of normalization layers when comparing feature extractors.

## Worked example

Replace the final classifier of a pretrained ResNet with one output per disease class. Compare frozen and fine-tuned variants.

## Try it

Measure whether the smallest class improves and report added compute.

## Check your reasoning

Preserve the exact evaluation set and compare per-class recall. A weighted average can increase even while the rarest class gets worse. Include a confusion matrix and elapsed training time.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Train a CNN baseline in PyTorch](../p6-17/README.md) · [Next — Analyse errors with a confusion matrix](../p6-19/README.md)
