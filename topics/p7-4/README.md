# TF-IDF, word embeddings, sentiment analysis

Phase 7 · Week 24: vision and NLP

## Concept

TF-IDF weights terms by within-document frequency and corpus rarity. Dense embeddings capture learned similarities. A sentiment classifier still needs task-specific evaluation.

## Worked example

A unigram model sees good in both good and not good. Adding bigrams can distinguish the phrase if training includes it.

~~~python
from sklearn.feature_extraction.text import TfidfVectorizer
v = TfidfVectorizer(ngram_range=(1, 2))
x = v.fit_transform(["good", "not good"])
print(v.get_feature_names_out(), x.toarray())
~~~

## Try it

Fit vocabulary only on training text. Compare errors on negated phrases with a dense baseline.

## Check your reasoning

The bigram not good has its own feature in the second row. A high weight on that phrase requires labeled examples. Adding bigrams alone does not guarantee a correct sentiment prediction.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Tokenization (word and subword)](../p7-3/README.md) · [Next — Self-attention and multi-head attention](../p7-5/README.md)
