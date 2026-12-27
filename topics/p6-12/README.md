# Embeddings

Phase 6 · Week 23: sequences

## Concept

An embedding table maps discrete IDs to trainable vectors. Geometry emerges from the training objective, so proximity depends on the task.

### A lookup table with gradients

An embedding is equivalent to multiplying a one-hot vector by a matrix, but direct indexing avoids materializing a vector the size of the vocabulary.

1. A 10×4 table stores ten four-dimensional rows. Looking up IDs [1,2,1] returns a 3×4 array.
2. The first and last outputs are identical because they reference row one. Their gradient contributions both accumulate at that row.
3. For similarity search, normalize each row and compare dot products. For a supervised classifier let the downstream objective determine the useful geometry.

> [!WARNING]
> Token IDs are arbitrary addresses. ID 8 need not mean anything closer to 9 than to 1.

## Worked example

A vocabulary of 10000 with dimension 64 has 640000 weights. Looking up three IDs yields three vectors.

~~~python
import numpy as np
table = np.random.default_rng(42).normal(size=(10, 4))
vectors = table[[1, 2, 1]]
assert np.array_equal(vectors[0], vectors[2])
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Compare cosine similarity and dot product before and after normalizing embeddings.

## Check your reasoning

Three lookups yield shape (3,64), and repeated IDs select the same row. Normalized dot products equal cosine similarity for nonzero vectors. Raw dot products can favor large norms.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — RNN, LSTM, GRU](../p6-11/README.md) · [Next — Autoencoders](../p6-13/README.md)
