# Train a small character or token model

Phase 7 · Project: Mini-GPT from scratch

## Concept

Language modeling uses shifted targets. The label at each position is the following token. Split documents before extracting overlapping windows to avoid leakage.

## Worked example

For ABCD use ABC as input and BCD as labels. A uniform vocabulary of V tokens has average loss log(V) in nats.

## Try it

Overfit one short passage, then measure validation perplexity as the exponential of average token loss.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Implement attention and a Transformer block](../p7-15/README.md) · [Next — Generate text and compare sampling settings](../p7-17/README.md)
