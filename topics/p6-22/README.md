# I can diagnose a loss curve

Phase 6 · Exit test

## Concept

Compare training and validation curves on matching metrics. Jointly flat losses suggest optimization or input issues. A widening gap suggests overfitting or distribution shift.

### Use small experiments to localize a failure

A validation loss curve combines model fit, evaluation code and data quality. Test these causes separately before increasing model size.

1. Freeze one tiny batch and repeat updates. If the model cannot fit it, check class labels, parameter registration and gradient flow.
2. If the tiny batch succeeds, compare losses on training and validation data in the same evaluation mode. Remove random augmentation for that comparison.
3. Split validation errors by collection date or device. A concentrated failure may indicate a shifted population instead of ordinary overfitting.

> [!WARNING]
> Training loss can exceed validation loss when dropout or heavy augmentation is active. Compare equivalent conditions before diagnosing the model.

## Worked example

If loss never beats random guessing, check target indexing and try fitting eight examples before adding regularization.

## Try it

Diagnose a rising validation loss and name one experiment that could distinguish label noise from overfitting.

## Check your reasoning

If the tiny batch cannot be memorized, inspect gradients, optimizer references and label alignment first. If it can, compare validation by data source and review labels in high-loss groups.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — I can write a training loop from memory](../p6-21/README.md) · [Next — Object detection and segmentation](../p7-1/README.md)
