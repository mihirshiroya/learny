# I can diagnose a loss curve

Phase 6 · Exit test

## Concept

Compare training and validation curves on matching metrics. Jointly flat losses suggest optimization or input issues. A widening gap suggests overfitting or distribution shift.

## Worked example

If loss never beats random guessing, check target indexing and try fitting eight examples before adding regularization.

## Try it

Diagnose a rising validation loss and name one experiment that could distinguish label noise from overfitting.

## Check your reasoning

If the tiny batch cannot be memorized, inspect gradients, optimizer references and label alignment first. If it can, compare validation by data source and review labels in high-loss groups.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — I can write a training loop from memory](../p6-21/README.md) · [Next — Object detection and segmentation](../p7-1/README.md)
