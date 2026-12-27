# Awareness of TensorFlow / Keras

Phase 6 · Week 23: sequences

## Concept

Keras provides a high-level layer and training API. TensorFlow supplies tensor operations and automatic differentiation through GradientTape.

## Worked example

A Dense layer with four inputs and three outputs has twelve kernel entries and three biases. Match loss configuration to logits or probabilities.

## Try it

Build the same layer in PyTorch and Keras and compare kernel orientation and parameter count.

## Check your reasoning

Both implementations use fifteen parameters. PyTorch Linear stores weights shaped (3,4) and Keras Dense uses (4,3). Transpose the kernel before comparing outputs on identical inputs.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Experiment tracking](../p6-14/README.md) · [Next — Write a small neural network in NumPy first](../p6-16/README.md)
