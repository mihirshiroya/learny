# Policy gradients and actor-critic

Phase 7 · Week 26: generative and RL

## Concept

Policy gradients raise the likelihood of actions with high estimated return. An actor chooses actions and a critic estimates value to reduce update variance.

### Connect a reward to a policy update

A policy outputs a distribution over actions. The critic estimates expected return in the current state so the actor can judge a sampled action relative to what normally happens there.

1. Suppose a state usually produces return 5. An action on this trajectory produces return 7, giving a positive advantage of 2.
2. The actor increases the log probability of that sampled action. A negative advantage would push its probability down instead.
3. The critic learns from the discrepancy between its estimate and a return target. Check whether its errors decrease while policy performance improves.

> [!WARNING]
> A single lucky trajectory can give a misleading advantage. Aggregate many episodes and report variability across seeds.

## Worked example

A return of 7 against predicted value 5 gives advantage 2. The same return against value 9 gives negative advantage.

## Try it

Explain how an inaccurate baseline affects learning and log both policy entropy and value error.

## Check your reasoning

A positive advantage increases the selected action’s log probability in a basic policy-gradient update. A poor state-only baseline can raise variance. Bootstrapped critic errors can also affect target quality.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Q-learning and Deep Q-networks](../p7-12/README.md) · [Next — Build a tokenizer](../p7-14/README.md)
