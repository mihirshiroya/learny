# Self-attention and multi-head attention

Phase 7 · Week 25: Transformers

## Concept

Self-attention compares each query with keys, divides scores by the square root of key width, then mixes values with softmax weights. Multiple heads learn different projections.

### Trace a single attention head

Imagine reading three tokens in sequence. Each token creates a query for information it needs, a key that other queries can compare against and a value containing information it can contribute.

1. For three identity vectors with width three, the raw query-key product has ones on the diagonal and zeros elsewhere. Divide by √3 to get diagonal scores near 0.577.
2. The second token can see positions one and two. Its scores become [0,0.577,−∞]. Softmax gives approximate weights [0.360,0.640,0].
3. Mix values 2 and 8 to obtain about 5.84. The future value 4 has zero influence on this row. Other heads may learn different projections before their outputs are concatenated.

> [!WARNING]
> Mask impossible positions before normalizing. Replacing a forbidden score with zero still gives it positive mass after exponentiation.

## Worked example

~~~math
\operatorname{Attention}(Q,K,V)=\operatorname{softmax}\left(\frac{QK^T}{\sqrt{d_k}}+M\right)V
~~~

Here M is zero on allowed positions and negative infinity elsewhere. Each row uses a separate softmax.

| Query | Visible values | Output in the example |
|---|---|---:|
| First | 2 | 2.000 |
| Second | 2, 8 | 5.843 |
| Third | 2, 8, 4 | 4.529 |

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

~~~output
[[2.        ]
 [5.84274485]
 [4.52891692]]
~~~

## Try it

Calculate a 3×3 causal mask and verify every allowed row sums to one after softmax.

## Check your reasoning

The permitted columns are [0], [0,1] and [0,1,2]. Mask before softmax so excluded tokens get zero mass. Dividing by √d keeps score variance roughly stable for independent unit-variance coordinates.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — TF-IDF, word embeddings, sentiment analysis](../p7-4/README.md) · [Next — Positional encoding, encoder and decoder](../p7-6/README.md)
