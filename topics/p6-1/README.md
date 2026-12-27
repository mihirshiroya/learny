# Perceptron and multilayer perceptron

Phase 6 · Week 20: neural networks

## Concept

A perceptron thresholds a weighted sum and separates data with one hyperplane. Hidden nonlinear layers compose several such regions.

### Construct a network for XOR

XOR is true exactly when one input is active. Plot the four binary points. The two positives occupy opposite corners and a straight decision boundary cannot separate them from both negatives.

1. Add the two input coordinates to form s. The possible values are zero, one and two.
2. Create two hidden features, ReLU(s) and ReLU(s−1). The second feature activates only at the upper end of this range.
3. Subtract twice the second feature from the first. The result rises from zero to one and falls back to zero, which matches XOR.

> [!WARNING]
> Adding linear layers without a nonlinear operation still produces one affine transformation. Extra depth alone does not solve this example.

## Worked example

| Inputs | Sum | First unit | Second unit | Output |
|---|---:|---:|---:|---:|
| 0,0 | 0 | 0 | 0 | 0 |
| 0,1 | 1 | 1 | 0 | 1 |
| 1,0 | 1 | 1 | 0 | 1 |
| 1,1 | 2 | 2 | 1 | 0 |

A single line cannot separate XOR positives from negatives. Two hidden units can detect different sides of a band.

~~~python
import numpy as np
x = np.array([[0,0],[0,1],[1,0],[1,1]])
s = x.sum(axis=1)
relu = lambda z: np.maximum(0, z)
assert (relu(s) - 2*relu(s-1)).tolist() == [0,1,1,0]
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Plot the four binary inputs and try a hidden representation using sum and absolute difference.

## Check your reasoning

For binary inputs the sums are 0,1,1,2. ReLU(s)−2ReLU(s−1) maps those to 0,1,1,0. Removing the nonlinearities collapses stacked linear layers into one affine map.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — I can spot data leakage in a pipeline](../p5-27/README.md) · [Next — Forward and backpropagation](../p6-2/README.md)
