# Autoencoders

Phase 6 · Week 23: sequences

## Concept

An encoder compresses input into a latent code. A decoder reconstructs it. A bottleneck or corruption task discourages copying every detail.

### Learn to compress without copying

An autoencoder receives an observation, encodes it into fewer coordinates and reconstructs it. The loss penalizes disagreement between the target and reconstructed observation.

1. Flatten an 8×8 grayscale image into 64 numbers. Compress it to eight latent values and decode back to 64.
2. Compare reconstruction error against predicting the average training image. Inspect which details are systematically lost.
3. For denoising add noise only to the input and compare against the clean target. Evaluate with new noise realizations.

> [!WARNING]
> A flexible model may learn to reconstruct anomalies too. A large error is a hypothesis to investigate, not a guaranteed anomaly label.

## Worked example

Train on noisy images with clean targets to encourage denoising. Low reconstruction loss alone does not prove useful class separation.

## Try it

Visualize failures by class and compare against an identity baseline.

## Check your reasoning

Check whether a trivial copier already has low loss. Test denoising on previously unseen corruption and inspect reconstruction residuals by class before using them as anomaly scores.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Embeddings](../p6-12/README.md) · [Next — Experiment tracking](../p6-14/README.md)
