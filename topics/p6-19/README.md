# Analyse errors with a confusion matrix

Phase 6 · Project: Plant disease image classifier

## Concept

Rows of a confusion matrix can be normalized by true class to expose recall. Inspecting actual errors separates label issues from representation problems.

### Turn a confusion cell into a testable hypothesis

A high off-diagonal count points to a type of error. Inspect the examples to decide whether the cause is visual similarity, inconsistent annotation or a data collection artifact.

1. Select rows with actual rust and predicted healthy. Calculate that cell as a fraction of all rust cases.
2. Review a sample next to correctly recognized rust cases. Record lighting, symptom size, image resolution and annotation disagreements.
3. If errors cluster in dim photos, evaluate a controlled brightness change on a separate set before introducing new augmentation.

> [!WARNING]
> Improving a cell by relabeling examples after seeing model output can bias evaluation. Use a documented independent review process.

## Worked example

If 12 of 20 rust images are called healthy, that pair alone loses 60% of rust cases even if overall accuracy is high.

## Try it

Review sample images from the biggest off-diagonal cell and propose a targeted test.

## Check your reasoning

If twelve of twenty rust cases are missed, rust recall is at most 40%. Inspect whether backgrounds or collection conditions correlate with that error before gathering more of the same data.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Improve it with transfer learning](../p6-18/README.md) · [Next — Publish a web demo](../p6-20/README.md)
