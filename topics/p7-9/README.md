# Multimodal models

Phase 7 · Week 25: Transformers

## Concept

Multimodal systems align inputs such as images and text through shared representations or cross-attention. Alignment requires matched examples.

### Define what counts as a matching pair

An image-text retrieval model maps both modalities into compatible vector spaces. A correct caption should rank above captions for unrelated images.

1. Build a batch of three images and three corresponding captions. Pairwise similarities form a 3×3 table.
2. The diagonal holds the intended pairs. A row-wise objective asks each image to select its caption. A column-wise objective asks the reverse.
3. Add a near-match that changes only a number or color. Check whether the model notices the difference while retaining the main subject.

> [!WARNING]
> Two valid descriptions of the same scene can become false negatives if the loss assumes precisely one valid caption per image.

## Worked example

A contrastive model increases matching image-caption similarity relative to other pairs in the batch. Two valid captions can become accidental negatives.

## Try it

Evaluate retrieval on near-identical images with different counts or colors.

## Check your reasoning

Measure retrieval in both directions. Construct hard negatives that differ only in the requested property. Strong performance on generic captions may conceal failures on exact counts or spatial relations.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Hugging Face Transformers](../p7-8/README.md) · [Next — VAEs, GANs, diffusion models](../p7-10/README.md)
