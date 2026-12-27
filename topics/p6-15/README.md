# Awareness of TensorFlow / Keras

Phase 6 · Week 23: sequences

## Concept

Keras provides a high-level layer and training API. TensorFlow supplies tensor operations and automatic differentiation through GradientTape.

### Map the same network between frameworks

A dense layer computes an affine transformation. Frameworks may store the same weight map with opposite axis conventions, which matters when porting a trained model.

1. For five examples with four features, the input shape is (5,4). Three output classes require a (5,3) result.
2. A Keras Dense kernel stores shape (4,3). PyTorch Linear stores (3,4) and uses its transpose in the forward operation.
3. Transfer the transposed kernel and the same bias, disable stochastic layers and compare predictions on one fixed input batch.

> [!WARNING]
> Check whether the model returns raw scores or normalized probabilities before choosing a cross-entropy loss.

## Worked example

A Dense layer with four inputs and three outputs has twelve kernel entries and three biases. Match loss configuration to logits or probabilities.

## Try it

Build the same layer in PyTorch and Keras and compare kernel orientation and parameter count.

## Check your reasoning

Both implementations use fifteen parameters. PyTorch Linear stores weights shaped (3,4) and Keras Dense uses (4,3). Transpose the kernel before comparing outputs on identical inputs.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Experiment tracking](../p6-14/README.md) · [Next — Write a small neural network in NumPy first](../p6-16/README.md)
