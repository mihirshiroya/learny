# Mini-task: train an agent on a Gymnasium environment

Phase 7 · Project: Mini-GPT from scratch

## Concept

Gymnasium separates resetting from stepping. An episode ends on termination or truncation but bootstrapping rules differ because a time cap can interrupt a valid state.

### Separate exploration from evaluation

Training requires trying unfamiliar actions. Evaluation needs a clear policy definition. An exploratory policy can understate the quality of the values an agent has learned.

1. Create an environment and store both the observation and metadata from reset. At every step save reward and the two end flags.
2. During training explore with a specified probability. At evaluation choose the highest-valued action under a documented tie rule.
3. Compare against a random policy over the same set of fresh seeds. Report successes divided by completed episodes and mean return.

> [!WARNING]
> A lucky single episode can make an untrained agent look successful. Report the evaluation count and the environment’s randomness settings.

## Worked example

In FrozenLake compare random actions with a tabular policy. Separate training exploration from greedy evaluation on fresh seeds.

## Try it

Report mean success and the number of episodes. Compare slippery and deterministic transitions.

## Check your reasoning

Track completed episodes and use a fresh evaluation policy. A frozen random seed can make a result reproducible while still covering too few trajectories to estimate expected performance.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Generate text and compare sampling settings](../p7-17/README.md) · [Next — I can draw a Transformer block and explain each part](../p7-19/README.md)
