# Tokenization (word and subword)

Phase 7 · Week 24: vision and NLP

## Concept

A tokenizer maps text into discrete IDs. Word vocabularies struggle with unseen words. Subword methods reuse pieces and trade shorter sequences against larger vocabularies.

### Build a vocabulary from repeated pieces

A word vocabulary needs a new entry for every observed form. A subword tokenizer can share the cost of recurring stems and suffixes across many words.

1. List learn, learner and learning. A character vocabulary represents them all but produces long sequences.
2. A vocabulary containing learn, er and ing can encode each using one or two pieces. A byte-pair learner discovers recurring adjacent pairs from counts.
3. Evaluate token lengths and unknown symbols on held-out documents. Fit the vocabulary only on allowed training text.

> [!WARNING]
> Decoding a normalized string may lose original capitalization or spaces. Specify what kind of round trip the tokenizer promises.

## Worked example

A vocabulary containing learn and ing can represent learning in two pieces. Character fallback handles rare spellings at a higher sequence cost.

## Try it

Count tokens for code, accented text and a short English sentence with the same tokenizer.

## Check your reasoning

A rare identifier may split into many subwords. Count with the actual tokenizer and include special tokens. Character count is a poor budget estimator for mixed languages and code.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Text cleaning, stemming, lemmatization](../p7-2/README.md) · [Next — TF-IDF, word embeddings, sentiment analysis](../p7-4/README.md)
