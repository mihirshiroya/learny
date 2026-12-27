# Perceptron and multilayer perceptron

Phase 6 · Week 20: neural networks

## Concept

A perceptron thresholds a weighted sum and separates data with one hyperplane. Hidden nonlinear layers compose several such regions.

## Worked example

A single line cannot separate XOR positives from negatives. Two hidden units can detect different sides of a band.

~~~python
import numpy as np
x = np.array([[0,0],[0,1],[1,0],[1,1]])
s = x.sum(axis=1)
relu = lambda z: np.maximum(0, z)
assert (relu(s) - 2*relu(s-1)).tolist() == [0,1,1,0]
~~~

## Try it

Plot the four binary inputs and try a hidden representation using sum and absolute difference.

## Check your reasoning

For binary inputs the sums are 0,1,1,2. ReLU(s)−2ReLU(s−1) maps those to 0,1,1,0. Removing the nonlinearities collapses stacked linear layers into one affine map.

## Further reading

[Neural Networks: Zero to Hero (Karpathy)](https://karpathy.ai/zero-to-hero.html) · [Practical Deep Learning (fast.ai)](https://course.fast.ai/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch tutorials](https://pytorch.org/tutorials/)

[All topics](../../README.md) · [Previous — I can spot data leakage in a pipeline](../p5-27/README.md) · [Next — Forward and backpropagation](../p6-2/README.md)
