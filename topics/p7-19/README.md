# I can draw a Transformer block and explain each part

Phase 7 · Exit test

## Concept

A Transformer block mixes information across positions through attention and transforms features within each position through an MLP. Residuals preserve a path for information and gradients.

### Explain the block by preserving the residual shape

The backbone of a Transformer keeps a sequence of vectors at a fixed model width. Internal operations expand, split and recombine them before each residual addition.

1. Start with (2,10,128) for two sequences of ten positions. Four heads produce query, key and value views shaped (2,4,10,32).
2. Each head forms a 10×10 attention table and returns ten vectors of width 32. Concatenation restores width 128.
3. A position-wise MLP can expand width to 512 and project back to 128. The final residual addition again yields (2,10,128).

> [!WARNING]
> The score matrix mixes positions. The feed-forward layer mixes features within each position. Confusing these roles makes it difficult to explain the quadratic dependence on sequence length.

## Worked example

Draw input → norm → attention → add → norm → MLP → add. Both additions require equal widths.

## Try it

Annotate every dimension, mask and skip connection. Explain which operation has quadratic score storage.

## Check your reasoning

For batch B, length T and hidden width D, a residual stream has shape (B,T,D). Full attention scores occupy B×heads×T² entries when materialized. Doubling T quadruples that term.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Mini-task: train an agent on a Gymnasium environment](../p7-18/README.md) · [Next — Tokens, context windows, sampling, cost](../p8-1/README.md)
