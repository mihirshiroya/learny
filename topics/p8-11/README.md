# Fine-tuning with LoRA / QLoRA

Phase 8 · Week 29: agents and tuning

## Concept

LoRA freezes a base weight and learns a low-rank update. QLoRA stores the frozen base in reduced precision while training adapters at suitable compute precision.

### Count adapter parameters

A frozen linear transformation maps 4,096 inputs to 4,096 outputs. LoRA adds a trainable low-rank correction to its output.

1. The original weight contains 16,777,216 values. Choose rank 8 and map the input down to eight coordinates.
2. Project those eight coordinates back to 4,096. The two adapters contain 65,536 parameters together, about 0.39% of the original matrix.
3. During training only the chosen adapter weights receive updates in this setup. QLoRA also stores the frozen base in low precision.

> [!WARNING]
> The parameter ratio describes this layer's trainable weights. Activation memory and the frozen model still occupy device memory.

## Worked example

~~~math
y = Wx + \frac{\alpha}{r}B(Ax)
~~~

For a column input, A has shape (r, input width), B has shape (output width, r), and α scales the update. At α = 16 and rank 8 the update is doubled.

A 1024×1024 layer has 1048576 weights. Rank-eight factors require 8×(1024+1024)=16384 trainable entries before any extras.

~~~python
import numpy as np
rng = np.random.default_rng(1)
x = rng.normal(size=(2, 8))
w = rng.normal(size=(8, 8))
a, b = rng.normal(size=(8, 2)), rng.normal(size=(2, 8))
np.testing.assert_allclose(x @ (w + a @ b), x @ w + (x @ a) @ b)
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Compare trainable counts at ranks 4 and 16 and evaluate a held-out task for regression.

## Check your reasoning

Rank four needs 8192 entries and rank sixteen needs 32768 for the example layer. Adapter savings do not remove the frozen base model from memory.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Model Context Protocol (MCP)](../p8-10/README.md) · [Next — Quantization and local inference](../p8-12/README.md)
