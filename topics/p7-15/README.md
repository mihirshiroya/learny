# Implement attention and a Transformer block

Phase 7 · Project: Mini-GPT from scratch

## Concept

A pre-normalized block applies attention to normalized states, adds a residual, then repeats for a position-wise feed-forward network.

## Worked example

For width 128 and four equal heads the key width is 32. Split and transpose to (batch, heads, tokens, 32) before multiplying by transposed keys.

~~~python
import torch
torch.manual_seed(7)
block = torch.nn.TransformerEncoderLayer(16, 4, batch_first=True, norm_first=True)
block.eval()
x = torch.randn(1, 5, 16)
mask = torch.nn.Transformer.generate_square_subsequent_mask(5)
a = block(x, src_mask=mask)
x[:, -1] += torch.randn(16)
b = block(x, src_mask=mask)
torch.testing.assert_close(a[:, :-1], b[:, :-1])
~~~

## Try it

Perturb only the last token and assert all earlier predictions stay unchanged with dropout disabled.

## Check your reasoning

The causal test should leave every earlier output unchanged within tolerance. Each head has scores shaped (batch,heads,tokens,tokens) collectively. Changing a future token must not influence any earlier row.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Build a tokenizer](../p7-14/README.md) · [Next — Train a small character or token model](../p7-16/README.md)
