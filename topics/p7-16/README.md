# Train a small character or token model

Phase 7 · Project: Mini-GPT from scratch

## Concept

Language modeling uses shifted targets. The label at each position is the following token. Split documents before extracting overlapping windows to avoid leakage.

### Create the labels by shifting

A character model predicts one successor per input position. The same token appears as a target at one position and as input at the next.

1. Choose a sequence of length five, such as HELLO. Input HELL and labels ELLO give four training predictions.
2. For batch size two and vocabulary size V the logits have shape (2,4,V). Flatten the first two axes consistently in predictions and targets.
3. Use a causal mask and compare mean loss with the uniform baseline. Check whether generated text goes beyond repeating the shortest common fragment.

> [!WARNING]
> Splitting overlapping windows at random can place nearly identical sequences in training and validation. Split source documents or long contiguous blocks first.

## Worked example

~~~python
import torch
from torch import nn
torch.manual_seed(4)
text = "HELLO"
vocab = sorted(set(text))
tokens = torch.tensor([vocab.index(c) for c in text])
inputs, targets = tokens[:-1], tokens[1:]
# A bigram baseline uses only the current symbol to predict its successor.
model = nn.Embedding(len(vocab), len(vocab))
opt = torch.optim.SGD(model.parameters(), lr=1.)
for _ in range(80):
    opt.zero_grad()
    loss = nn.functional.cross_entropy(model(inputs), targets)
    loss.backward()
    opt.step()
print(model(inputs).shape)
assert model(inputs).shape == (4, 4)
~~~

~~~output
torch.Size([4, 4])
~~~

The two L positions have different successors but identical inputs to this bigram model. The same row of the embedding table must predict both L and O. A model with earlier context can distinguish these two cases.

For ABCD use ABC as input and BCD as labels. A uniform vocabulary of V tokens has average loss log(V) in nats.

## Try it

Overfit one short passage, then measure validation perplexity as the exponential of average token loss.

## Check your reasoning

For four equally likely symbols the uniform baseline is log(4) nats and perplexity 4. A tiny training loss with poor validation perplexity points to memorization or mismatched text distributions.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Implement attention and a Transformer block](../p7-15/README.md) · [Next — Generate text and compare sampling settings](../p7-17/README.md)
