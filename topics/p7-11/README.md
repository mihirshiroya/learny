# Markov decision processes

Phase 7 · Week 26: generative and RL

## Concept

An MDP describes states, actions, transition probabilities, rewards and a discount factor. The Markov assumption requires the state to summarize relevant history.

## Worked example

The same position with opposite velocity has different future motion. Adding velocity can make the representation more informative.

~~~python
rewards = [1, 2, 3]
value = 0
for reward in reversed(rewards):
    value = reward + .5 * value
assert value == 2.75
~~~

## Try it

For rewards 1,2,3 and discount 0.5, compute the return and explain how discounting shifts preference.

## Check your reasoning

The return is 1+0.5×2+0.25×3=2.75. Reducing the discount toward zero prioritizes the first reward. Missing velocity can make identical observations require different actions.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — VAEs, GANs, diffusion models](../p7-10/README.md) · [Next — Q-learning and Deep Q-networks](../p7-12/README.md)
