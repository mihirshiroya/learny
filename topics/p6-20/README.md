# Publish a web demo

Phase 6 · Project: Plant disease image classifier

## Concept

A prediction UI must share training transformations and explain limitations. Validate image type, dimensions and channel ordering before inference.

### Specify the inference contract

A web demo must accept real files and convert them to exactly the representation expected during training. Write down the input limits and the model’s valid domain.

1. Validate file type and dimensions, correct image orientation and convert to the expected channels.
2. Apply the evaluation transformation, add a batch dimension and run inference without training-time dropout.
3. Map output indices through a saved class list. Present uncertainty and known limitations alongside the prediction.

> [!WARNING]
> A softmax distribution always allocates its mass among known classes. An unrelated input can still receive a confident label.

## Worked example

A grayscale upload should follow a documented conversion or yield a clear message. Show top candidates with uncertainty caveats.

## Try it

Test corrupt and unrelated images, and document which species the model covers.

## Check your reasoning

Reject unreadable inputs with a clear error. Verify a known reference image follows the same resizing, channel order and normalization as the training data. Avoid treating confidence as a diagnosis.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Analyse errors with a confusion matrix](../p6-19/README.md) · [Next — I can write a training loop from memory](../p6-21/README.md)
