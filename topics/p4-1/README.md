# NumPy arrays, broadcasting, vectorization

Phase 4 · Week 13: libraries

## Concept

NumPy aligns shapes from the trailing dimensions. Equal sizes or a size of one allow broadcasting. Array operations run compiled loops over many elements.

## Worked example

Subtracting a length-three vector from a 5×3 array centers three columns if the vector contains their means.

~~~python
import numpy as np
x = np.arange(15).reshape(5, 3)
centered = x - x.mean(axis=0)
np.testing.assert_allclose(centered.mean(axis=0), 0)
~~~

## Try it

Use keepdims=True to center rows. Explain the unexpected 5×5 output of (5,1) minus (5,).

## Check your reasoning

For a 5×3 matrix use axis=1 and keepdims=True to obtain five row means shaped (5,1). Combining (5,1) and (5,) treats the latter as (1,5), producing all pairwise combinations.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — I can explain eigenvectors and Bayes theorem in plain words](../p3-19/README.md) · [Next — Pandas: select, group, merge, reshape](../p4-2/README.md)
