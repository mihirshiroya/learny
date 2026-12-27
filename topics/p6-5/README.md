# SGD, momentum, Adam, learning-rate schedules

Phase 6 · Week 21: PyTorch and training

## Concept

SGD follows the sampled gradient. Momentum smooths updates over time. Adam maintains first and second moment estimates. A schedule changes the learning rate during training.

### Recognize optimizer state

Two optimizers can see the same current gradient and still choose different steps. Momentum remembers the direction of previous updates. Adam also tracks the scale of recent squared gradients.

1. For plain SGD, gradient 4 and learning rate 0.1 subtract 0.4 from the parameter.
2. For one momentum convention, velocity becomes 0.9 times the previous velocity plus the gradient. Starting from velocity 2 produces 5.8 and a step of 0.58.
3. Adam normalizes a running first moment by a square-root second moment with bias correction and a stabilizing constant. Compare its actual update on a controlled scalar problem.

> [!WARNING]
> When resuming training, restore optimizer and scheduler state as well as weights. Otherwise the first resumed steps can be very different.

## Worked example

On a steep narrow valley, momentum can reduce zigzagging. Excessive learning rates still cause unstable loss.

## Try it

Compare optimizers with matched update budgets and log the actual rate at each epoch.

## Check your reasoning

A comparable experiment fixes data order, initialization and number of updates as far as possible. Tune rates separately and document the schedule. A single shared rate may disadvantage one optimizer.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Tensors, autograd, datasets, data loaders](../p6-4/README.md) · [Next — Vanishing gradients, initialization](../p6-6/README.md)
