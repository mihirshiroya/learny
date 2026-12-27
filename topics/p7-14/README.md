# Build a tokenizer

Phase 7 · Project: Mini-GPT from scratch

## Concept

A tokenizer needs a stable vocabulary, reversible mappings and explicit behavior for unknown inputs. Save the mapping alongside the model.

### Test a character tokenizer

Build a vocabulary once, save the mapping and reuse it for validation and inference. Changing the mapping after training silently changes the meaning of model inputs.

1. The unique characters of banana are a,b,n. Sorting gives a stable order and reserving zero for unknowns shifts them to IDs 1,2,3.
2. Encode the characters in sequence to obtain 2,1,3,1,3,1. Append an unseen exclamation mark and its ID becomes zero.
3. Decoding the final token produces the unknown marker. Exact recovery is possible for the original word but not for the unseen punctuation.

> [!WARNING]
> Padding and unknown symbols serve different purposes. Give them different IDs if batching variable-length sequences.

## Worked example

Sorted characters from banana give a,b,n. Assign distinct reserved IDs before regular characters to avoid collisions.

~~~python
chars = ["<unk>"] + sorted(set("banana"))
ids = {ch: i for i, ch in enumerate(chars)}
encoded = [ids.get(ch, 0) for ch in "banana!"]
assert "".join(chars[i] for i in encoded) == "banana<unk>"
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Test decode(encode(text)) on repeated characters, whitespace and an unseen symbol.

## Check your reasoning

With unknown ID zero, banana maps to [2,1,3,1,3,1] for the sorted vocabulary. The original unseen symbol is lost unless a reversible fallback such as byte encoding is used.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Policy gradients and actor-critic](../p7-13/README.md) · [Next — Implement attention and a Transformer block](../p7-15/README.md)
