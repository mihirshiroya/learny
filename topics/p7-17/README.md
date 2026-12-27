# Generate text and compare sampling settings

Phase 7 · Project: Mini-GPT from scratch

## Concept

Temperature divides logits before softmax. Lower positive temperatures favor dominant tokens. Top-k limits candidate count and nucleus sampling limits cumulative mass.

## Worked example

For logits [2,1], temperature 0.5 doubles the gap to 2 and increases the leading probability.

~~~python
import numpy as np
for t in [.5, 1., 2.]:
    logits = np.array([2., 1.]) / t
    p = np.exp(logits - logits.max())
    print(t, p / p.sum())
~~~

## Try it

Fix prompt and seed, vary one setting at a time and compare repetition and coherence across several samples.

## Check your reasoning

Lowering temperature from one to 0.5 increases the first probability from about 0.731 to 0.881. Compare several seeds because a single generated sample can conceal this change.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Train a small character or token model](../p7-16/README.md) · [Next — Mini-task: train an agent on a Gymnasium environment](../p7-18/README.md)
