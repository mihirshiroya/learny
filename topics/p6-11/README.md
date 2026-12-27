# RNN, LSTM, GRU

Phase 6 · Week 23: sequences

## Concept

An RNN carries state across tokens. LSTMs use a separate gated cell and GRUs blend updates with fewer gates. Long dependencies still require careful evaluation.

## Worked example

In a sequence classification task, padding can overwrite the useful final state. Use lengths or gather the last valid state.

## Try it

Compare accuracy on short and long sequences using the same split.

## Check your reasoning

Lengths must refer to unpadded tokens. Gather at length minus one for a forward-only sequence or use packed sequences. Report errors by original length to detect degradation on long inputs.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Data augmentation and transfer learning](../p6-10/README.md) · [Next — Embeddings](../p6-12/README.md)
