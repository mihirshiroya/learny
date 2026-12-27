# Hugging Face Transformers

Phase 7 · Week 25: Transformers

## Concept

Transformers bundles model configurations, tokenizers and pretrained parameters. A checkpoint expects its own vocabulary, special tokens and preprocessing.

### Trace one Hugging Face inference request

A checkpoint is a bundle of assumptions about vocabulary, special tokens, architecture and output heads. Keep all loaded components on the same compatible revision.

1. Tokenize a short and a long sentence together with padding. Check the IDs matrix and its attention mask.
2. A base encoder returns a hidden vector per position. A sequence classifier instead typically returns a score per class for the entire sentence.
3. When pooling manually, multiply by a broadcast mask and divide by the number of valid tokens. Compare the shorter sentence alone and in a padded batch.

> [!WARNING]
> A newly initialized classification head emits numbers even before training. Read loading warnings and validate on examples with known labels.

## Worked example

AutoTokenizer returns token IDs and an attention mask. AutoModel returns hidden states while a task-specific head may return class logits.

## Try it

Pin a model revision, inspect output shapes and confirm padding cannot affect your pooled embedding.

## Check your reasoning

Verify token IDs fit the vocabulary and that output axes match the selected head. When averaging hidden states, zero padded contributions and divide by the number of real tokens.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — BERT vs GPT families](../p7-7/README.md) · [Next — Multimodal models](../p7-9/README.md)
