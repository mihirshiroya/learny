# BERT vs GPT families

Phase 7 · Week 25: Transformers

## Concept

BERT-style encoders learn to recover masked tokens using surrounding context. GPT-style decoders predict subsequent tokens given a prefix.

### Match the training objective to the task

The difference between masked-token recovery and next-token prediction changes what context a prediction can use. Consider a sentence with a missing location.

1. For “She lives in [MASK] near the Seine”, a bidirectional encoder can use the river name after the gap.
2. A left-to-right model predicting the word immediately after “She lives in” cannot see the later clue unless the prompt supplies it earlier.
3. For entity extraction train or evaluate token-level labels. For completion score next-token predictions and inspect generated sequences.

> [!WARNING]
> A pretrained base model may lack an appropriate task head. Verify how the checkpoint was trained before interpreting its output.

## Worked example

A document classifier can pool encoder states. A completion system repeatedly extends a decoder prefix while caching earlier keys and values.

## Try it

Choose an architecture for named entities and one for completion. Specify which target positions contribute to loss.

## Check your reasoning

Entity recognition commonly uses an encoder with one classification loss per labeled token. Completion uses a decoder and shifted targets with future positions masked. Ignore padding in both losses.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Positional encoding, encoder and decoder](../p7-6/README.md) · [Next — Hugging Face Transformers](../p7-8/README.md)
