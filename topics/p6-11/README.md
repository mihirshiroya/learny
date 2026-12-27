# RNN, LSTM, GRU

Phase 6 · Week 23: sequences

## Concept

An RNN carries state across tokens. LSTMs use a separate gated cell and GRUs blend updates with fewer gates. Long dependencies still require careful evaluation.

### Carry information across a sequence

A recurrent layer reads one token and the previous hidden state to produce a new state. Reusing the same transition keeps parameter count independent of sequence length.

1. After reading the first word, the state encodes a prefix. Each subsequent word updates that representation.
2. An LSTM controls how much cell memory to retain, write and reveal. A GRU uses update and reset gates around a shared hidden state.
3. For variable-length examples use lengths to select the final meaningful state. Compare with processing the padded sequence naively.

> [!WARNING]
> Padding can look like a real input to the recurrence. A zero embedding does not necessarily leave the hidden state unchanged.

## Worked example

In a sequence classification task, padding can overwrite the useful final state. Use lengths or gather the last valid state.

## Try it

Compare accuracy on short and long sequences using the same split.

## Check your reasoning

Lengths must refer to unpadded tokens. Gather at length minus one for a forward-only sequence or use packed sequences. Report errors by original length to detect degradation on long inputs.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Data augmentation and transfer learning](../p6-10/README.md) · [Next — Embeddings](../p6-12/README.md)
