# Self-attention and multi-head attention

Phase 7 · Week 25: Transformers

## Concept

Self-attention compares each query with keys, divides scores by the square root of key width, then mixes values with softmax weights. Multiple heads learn different projections.

## Worked example

Two scores of zero produce equal weights. Values 2 and 8 yield 5. A causal mask excluding the second value gives 2.

~~~python
import numpy as np
q = k = np.eye(3)
v = np.array([[2.], [8.], [4.]])
scores = q @ k.T / np.sqrt(k.shape[1])
scores[np.triu_indices(3, 1)] = -np.inf
weights = np.exp(scores - scores.max(axis=1, keepdims=True))
weights /= weights.sum(axis=1, keepdims=True)
np.testing.assert_allclose(weights.sum(axis=1), 1)
assert (weights @ v)[0, 0] == 2
print(weights @ v)
~~~

## Try it

Calculate a 3×3 causal mask and verify every allowed row sums to one after softmax.

## Check your reasoning

The permitted columns are [0], [0,1] and [0,1,2]. Mask before softmax so excluded tokens get zero mass. Dividing by √d keeps score variance roughly stable for independent unit-variance coordinates.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — TF-IDF, word embeddings, sentiment analysis](../p7-4/README.md) · [Next — Positional encoding, encoder and decoder](../p7-6/README.md)
