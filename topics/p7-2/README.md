# Text cleaning, stemming, lemmatization

Phase 7 · Week 24: vision and NLP

## Concept

Cleaning normalizes variation but may erase signal. Stemming removes surface endings with rules. Lemmatization uses vocabulary and sometimes grammatical context.

## Worked example

A lemmatizer can map better to good when tagged as an adjective. Removing the word not reverses sentiment in not good.

## Try it

Compare predictions with punctuation and negation preserved versus removed.

## Check your reasoning

Compare the model on pairs such as good and not good. If both become the same token sequence, the cleaning pipeline has destroyed a distinction no downstream model can recover.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Object detection and segmentation](../p7-1/README.md) · [Next — Tokenization (word and subword)](../p7-3/README.md)
