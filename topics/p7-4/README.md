# TF-IDF, word embeddings, sentiment analysis

Phase 7 · Week 24: vision and NLP

## Concept

TF-IDF weights terms by within-document frequency and corpus rarity. Dense embeddings capture learned similarities. A sentiment classifier still needs task-specific evaluation.

### Compare rare features with shared ones

A term occurring in nearly every document carries little information about which document a query should retrieve. TF-IDF increases relative weight for terms that occur in fewer documents.

1. Build a vocabulary from good and not good. The word good occurs in both documents while not occurs only in the second.
2. Allow two-word combinations so not good becomes its own feature. In the second document the rare features receive higher weights.
3. The vectorizer normalizes each row by default. Inspect both feature names and values before interpreting a coefficient.

> [!WARNING]
> A vectorizer knows which words occur together. It still needs labeled examples or rules to translate those features into a sentiment prediction.

## Worked example

A unigram model sees good in both good and not good. Adding bigrams can distinguish the phrase if training includes it.

~~~python
from sklearn.feature_extraction.text import TfidfVectorizer
v = TfidfVectorizer(ngram_range=(1, 2))
x = v.fit_transform(["good", "not good"])
print(v.get_feature_names_out(), x.toarray())
~~~

~~~output
['good' 'not' 'not good'] [[1.         0.         0.        ]
 [0.44943642 0.6316672  0.6316672 ]]
~~~

## Try it

Fit vocabulary only on training text. Compare errors on negated phrases with a dense baseline.

## Check your reasoning

The bigram not good has its own feature in the second row. A high weight on that phrase requires labeled examples. Adding bigrams alone does not guarantee a correct sentiment prediction.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Tokenization (word and subword)](../p7-3/README.md) · [Next — Self-attention and multi-head attention](../p7-5/README.md)
