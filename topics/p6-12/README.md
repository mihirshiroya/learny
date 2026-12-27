# Embeddings

Phase 6 · Week 23: sequences

## Concept

An embedding table maps discrete IDs to trainable vectors. Geometry emerges from the training objective, so proximity depends on the task.

## Worked example

A vocabulary of 10000 with dimension 64 has 640000 weights. Looking up three IDs yields three vectors.

~~~python
import numpy as np
table = np.random.default_rng(42).normal(size=(10, 4))
vectors = table[[1, 2, 1]]
assert np.array_equal(vectors[0], vectors[2])
~~~

## Try it

Compare cosine similarity and dot product before and after normalizing embeddings.

## Check your reasoning

Three lookups yield shape (3,64), and repeated IDs select the same row. Normalized dot products equal cosine similarity for nonzero vectors. Raw dot products can favor large norms.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — RNN, LSTM, GRU](../p6-11/README.md) · [Next — Autoencoders](../p6-13/README.md)
