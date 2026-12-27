# I can write a training loop from memory

Phase 6 · Exit test

## Concept

A training iteration clears gradients, predicts, computes loss, differentiates and steps the optimizer. Validation uses a separate mode and no updates.

### Verify the loop on a known function

This example learns y=2x on three symmetric points. It is small enough to predict the ideal weight and bias before running any code.

1. Set the layer to training mode, clear existing gradients and evaluate the current parameters on the batch.
2. Compute squared error against twice the input, call backward and let the optimizer change both weight and bias.
3. After training, use an input absent from the batch. At x=2 the expected result is 4. A small error verifies both training and evaluation.

> [!WARNING]
> Calling backward without optimizer.step computes gradients but never applies them. Inspect an actual parameter before and after the first update.

## Worked example

Forgetting zero_grad adds gradients across batches. Intentional accumulation instead scales each minibatch loss and steps on a schedule.

~~~python
import torch
torch.manual_seed(0)
model = torch.nn.Linear(1, 1)
opt = torch.optim.SGD(model.parameters(), lr=.1)
x = torch.tensor([[-1.], [0.], [1.]])
model.train()
for epoch in range(100):
    opt.zero_grad()
    loss = (model(x) - 2*x).square().mean()
    loss.backward()
    opt.step()
model.eval()
with torch.no_grad():
    assert abs(model(torch.tensor([[2.]])).item() - 4) < .01
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Write a loop and assert that one parameter changes during training but remains fixed in validation.

## Check your reasoning

A parameter snapshot should change after an optimizer step with nonzero gradients. It must stay fixed through validation. Compare cloned tensors because a reference to the original storage changes with it.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — Publish a web demo](../p6-20/README.md) · [Next — I can diagnose a loss curve](../p6-22/README.md)
