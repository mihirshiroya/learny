# Experiment tracking

Phase 6 · Week 23: sequences

## Concept

A run record connects code, data, hyperparameters, random state and metrics. Without dataset and split versions, two scores can be incomparable.

## Worked example

Log the seed, commit, manifest hash, optimizer, learning rate and validation metric alongside each checkpoint.

## Try it

Recreate the best run in a new directory and report variability over three seeds.

## Check your reasoning

A reproducible record identifies the exact split and source version as well as the model. Seeds help, but GPU kernels and library changes may still alter results. Report a range across reruns.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Autoencoders](../p6-13/README.md) · [Next — Awareness of TensorFlow / Keras](../p6-15/README.md)
