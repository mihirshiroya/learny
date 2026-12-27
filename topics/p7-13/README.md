# Policy gradients and actor-critic

Phase 7 · Week 26: generative and RL

## Concept

Policy gradients raise the likelihood of actions with high estimated return. An actor chooses actions and a critic estimates value to reduce update variance.

## Worked example

A return of 7 against predicted value 5 gives advantage 2. The same return against value 9 gives negative advantage.

## Try it

Explain how an inaccurate baseline affects learning and log both policy entropy and value error.

## Check your reasoning

A positive advantage increases the selected action’s log probability in a basic policy-gradient update. A poor state-only baseline can raise variance. Bootstrapped critic errors can also affect target quality.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Q-learning and Deep Q-networks](../p7-12/README.md) · [Next — Build a tokenizer](../p7-14/README.md)
