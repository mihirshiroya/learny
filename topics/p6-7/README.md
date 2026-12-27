# Dropout, batch norm, early stopping

Phase 6 · Week 21: PyTorch and training

## Concept

Dropout masks activations during training. Batch normalization uses batch statistics in training and typically running estimates during evaluation. Early stopping selects a validation checkpoint.

### Compare training with inference

A validation pass should simulate the deployed model. Some layers change behavior depending on the mode flag, independently of whether gradients are recorded.

1. At dropout probability 0.5, surviving activations are typically scaled by two during training. Repeated masks produce different subnetworks.
2. At evaluation, dropout passes values through. Standard BatchNorm uses stored running statistics instead of recomputing them from this batch.
3. Track validation loss after each epoch. Save a copy of the best parameters and restore that copy after the patience limit.

> [!WARNING]
> Keeping a mutable reference to the current weights can overwrite the best checkpoint during later epochs. Persist a snapshot or deep copy.

## Worked example

Repeated evaluation with training mode active may change predictions. Call model.eval() and disable gradient recording separately.

## Try it

Compare predictions across five passes in both modes. Save the best validation state rather than the last.

## Check your reasoning

Evaluation mode changes the behavior of dropout and batch normalization. Disabling gradients reduces tracking overhead and does not replace evaluation mode. Use the saved validation checkpoint only after selecting it.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Vanishing gradients, initialization](../p6-6/README.md) · [Next — Convolution and pooling](../p6-8/README.md)
