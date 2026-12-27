# Jupyter and Google Colab (free GPU access, subject to limits)

Phase 0 · Tools

## Concept

A notebook kernel retains variables across cells. Display order can conceal dependencies on state from earlier runs. Colab runtimes are disposable.

## Worked example

Define x in the last cell and use it in the first. The notebook may appear healthy until a fresh run fails.

~~~python
import random
def sample(seed):
    return random.Random(seed).sample(range(100), 4)
assert sample(42) == sample(42)
print(sample(42))
~~~

## Try it

Restart and run all cells in order. Save important outputs outside transient storage.

## Check your reasoning

After a kernel restart, the first cell must define or import everything it uses. A notebook that only works after manually running a later cell has a hidden ordering dependency.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Previous — GitHub account, README writing in Markdown](../p0-4/README.md) · [Next — Create a profile README with your 8-month plan](../p0-6/README.md)
