# Hugging Face Transformers

Phase 7 · Week 25: Transformers

## Concept

Transformers bundles model configurations, tokenizers and pretrained parameters. A checkpoint expects its own vocabulary, special tokens and preprocessing.

## Worked example

AutoTokenizer returns token IDs and an attention mask. AutoModel returns hidden states while a task-specific head may return class logits.

## Try it

Pin a model revision, inspect output shapes and confirm padding cannot affect your pooled embedding.

## Check your reasoning

Verify token IDs fit the vocabulary and that output axes match the selected head. When averaging hidden states, zero padded contributions and divide by the number of real tokens.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — BERT vs GPT families](../p7-7/README.md) · [Next — Multimodal models](../p7-9/README.md)
