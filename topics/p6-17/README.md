# Train a CNN baseline in PyTorch

Phase 6 · Project: Plant disease image classifier

## Concept

A CNN baseline establishes what the dataset supports before expensive changes. Split by plant or collection session to reduce near-duplicate leakage.

## Worked example

Stack two convolutions, nonlinearities and pooling before a classifier. First try to overfit a tiny balanced batch.

~~~python
import torch
from torch import nn
torch.manual_seed(0)
model = nn.Sequential(nn.Conv2d(3, 8, 3), nn.ReLU(),
    nn.AdaptiveAvgPool2d(1), nn.Flatten(), nn.Linear(8, 2))
images = torch.randn(4, 3, 32, 32)
labels = torch.tensor([0, 1, 0, 1])
optimizer = torch.optim.Adam(model.parameters(), lr=.001)
optimizer.zero_grad()
loss = nn.CrossEntropyLoss()(model(images), labels)
loss.backward()
optimizer.step()
print(loss.item())  # Synthetic shape check, not a quality estimate
~~~

## Try it

Record validation macro F1, per-class counts and inference time with fixed preprocessing.

## Check your reasoning

A synthetic forward and backward pass checks wiring. To claim accuracy, train on labeled examples and compare macro F1 with a simple majority baseline on independent groups.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Write a small neural network in NumPy first](../p6-16/README.md) · [Next — Improve it with transfer learning](../p6-18/README.md)
