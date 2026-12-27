# Analyse errors with a confusion matrix

Phase 6 · Project: Plant disease image classifier

## Concept

Rows of a confusion matrix can be normalized by true class to expose recall. Inspecting actual errors separates label issues from representation problems.

## Worked example

If 12 of 20 rust images are called healthy, that pair alone loses 60% of rust cases even if overall accuracy is high.

## Try it

Review sample images from the biggest off-diagonal cell and propose a targeted test.

## Check your reasoning

If twelve of twenty rust cases are missed, rust recall is at most 40%. Inspect whether backgrounds or collection conditions correlate with that error before gathering more of the same data.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Improve it with transfer learning](../p6-18/README.md) · [Next — Publish a web demo](../p6-20/README.md)
