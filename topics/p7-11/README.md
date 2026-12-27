# Markov decision processes

Phase 7 · Week 26: generative and RL

## Concept

An MDP describes states, actions, transition probabilities, rewards and a discount factor. The Markov assumption requires the state to summarize relevant history.

### Identify the information needed for a decision

A grid agent moves toward a goal with limited energy. Position alone may be insufficient because the same location with different battery levels requires different choices.

1. Define the state as position and remaining energy. Define allowed actions and specify whether movement can slip.
2. Assign an immediate reward for each transition, including the cost of movement and a terminal goal reward.
3. Compute the discounted return for two routes. A short risky route may outperform a longer safe one depending on transition probabilities and discount.

> [!WARNING]
> A simulation step counter may affect the best action when the task has a fixed horizon. Include remaining time when it is part of the actual task.

## Worked example

The same position with opposite velocity has different future motion. Adding velocity can make the representation more informative.

~~~python
rewards = [1, 2, 3]
value = 0
for reward in reversed(rewards):
    value = reward + .5 * value
assert value == 2.75
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

For rewards 1,2,3 and discount 0.5, compute the return and explain how discounting shifts preference.

## Check your reasoning

The return is 1+0.5×2+0.25×3=2.75. Reducing the discount toward zero prioritizes the first reward. Missing velocity can make identical observations require different actions.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — VAEs, GANs, diffusion models](../p7-10/README.md) · [Next — Q-learning and Deep Q-networks](../p7-12/README.md)
