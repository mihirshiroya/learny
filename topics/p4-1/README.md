# NumPy arrays, broadcasting, vectorization

Phase 4 · Week 13: libraries

## Concept

NumPy aligns shapes from the trailing dimensions. Equal sizes or a size of one allow broadcasting. Array operations run compiled loops over many elements.

### Predict the output shape first

A table of five customers and three features has shape (5,3). A feature mean has three values and can be subtracted from each row without manually copying it.

1. NumPy compares axes from the right. Width three matches width three. The missing leading dimension behaves as one.
2. Subtracting the mean vector gives five rows of deviations. Their column means are zero up to floating-point rounding.
3. For row centering keep the reduced axis so each of the five means occupies a separate row.

> [!WARNING]
> A broadcast operation can allocate a very large result even when the operands are small. Check dimensions before combining column and row vectors.

## Worked example

| Left shape | Right shape | Result |
|---|---|---|
| (5, 3) | (3,) | (5, 3) |
| (5, 3) | (5, 1) | (5, 3) |
| (5, 3) | (5,) | Error on the last axis |
| (5, 1) | (5,) | (5, 5) |

Subtracting a length-three vector from a 5×3 array centers three columns if the vector contains their means.

~~~python
import numpy as np
x = np.arange(15).reshape(5, 3)
centered = x - x.mean(axis=0)
np.testing.assert_allclose(centered.mean(axis=0), 0)
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Use keepdims=True to center rows. Explain the unexpected 5×5 output of (5,1) minus (5,).

## Check your reasoning

For a 5×3 matrix use axis=1 and keepdims=True to obtain five row means shaped (5,1). Combining (5,1) and (5,) treats the latter as (1,5), producing all pairwise combinations.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — I can explain eigenvectors and Bayes theorem in plain words](../p3-19/README.md) · [Next — Pandas: select, group, merge, reshape](../p4-2/README.md)
