# Multimodal models

Phase 7 · Week 25: Transformers

## Concept

Multimodal systems align inputs such as images and text through shared representations or cross-attention. Alignment requires matched examples.

## Worked example

A contrastive model increases matching image-caption similarity relative to other pairs in the batch. Two valid captions can become accidental negatives.

## Try it

Evaluate retrieval on near-identical images with different counts or colors.

## Check your reasoning

Measure retrieval in both directions. Construct hard negatives that differ only in the requested property. Strong performance on generic captions may conceal failures on exact counts or spatial relations.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Hugging Face Transformers](../p7-8/README.md) · [Next — VAEs, GANs, diffusion models](../p7-10/README.md)
