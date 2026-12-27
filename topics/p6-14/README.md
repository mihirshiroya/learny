# Experiment tracking

Phase 6 · Week 23: sequences

## Concept

A run record connects code, data, hyperparameters, random state and metrics. Without dataset and split versions, two scores can be incomparable.

### Make an experiment independently repeatable

A training dashboard is useful when every curve can be tied to its inputs. A descriptive run name alone cannot recreate a result.

1. Assign each run an ID and record the code revision, dataset manifest, exact split, package versions and initialization seed.
2. Store the parameter settings and validation metrics at consistent step intervals. Attach the checkpoint actually used for the reported score.
3. Compare two runs by changing one factor such as learning rate. Repeat across seeds to see whether the change survives initialization noise.

> [!WARNING]
> Selecting a favorite seed after inspecting test scores biases evaluation. Specify the seed policy before the final comparison.

## Worked example

Log the seed, commit, manifest hash, optimizer, learning rate and validation metric alongside each checkpoint.

## Try it

Recreate the best run in a new directory and report variability over three seeds.

## Check your reasoning

A reproducible record identifies the exact split and source version as well as the model. Seeds help, but GPU kernels and library changes may still alter results. Report a range across reruns.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Autoencoders](../p6-13/README.md) · [Next — Awareness of TensorFlow / Keras](../p6-15/README.md)
