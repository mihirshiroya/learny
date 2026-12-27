# Positional encoding, encoder and decoder

Phase 7 · Week 25: Transformers

## Concept

Attention needs position information to distinguish order. Encoders often read both directions. Autoregressive decoders mask future positions and may attend to encoder outputs.

### Why order needs a representation

The sentences “dogs chase cats” and “cats chase dogs” contain the same words. An architecture that only pools their unordered content has difficulty representing who performs the action.

1. Assign a different position signal to each slot. Swapping words now changes which content is paired with each position.
2. An encoder can combine evidence from both directions to represent the subject and object in context.
3. A causal decoder predicts the next token with access only to earlier target positions. In a translation model cross-attention can still consult the full source.

> [!WARNING]
> A padding mask excludes artificial tokens. A causal mask excludes future tokens. They solve different problems and may both be required.

## Worked example

For a translation task the encoder sees the complete source. The decoder predicts the next target word from earlier target tokens and source memory.

## Try it

Swap two tokens with and without position features. Explain the expected change to a pooled representation.

## Check your reasoning

Without positions or causal structure, permuting inputs permutes self-attention outputs and symmetric pooling can erase word order. Positional features break this symmetry. A causal mask also supplies order information.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Self-attention and multi-head attention](../p7-5/README.md) · [Next — BERT vs GPT families](../p7-7/README.md)
