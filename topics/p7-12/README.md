# Q-learning and Deep Q-networks

Phase 7 · Week 26: generative and RL

## Concept

Q-learning moves a state-action estimate toward reward plus discounted best future value. DQN approximates this table with a network and commonly uses replay and a target network.

### Update an action value

A Q-value estimates the return from taking an action and then behaving optimally. A sample transition supplies an immediate reward and evidence about the next state.

1. The old value is 4. Reward is 2 and the largest next-state value is 5. Discounting by 0.9 produces a target of 6.5.
2. The error is 2.5. Moving one tenth toward the target changes the estimate to 4.25.
3. A deep Q-network predicts many action values with shared weights. A separate target network slows changes in the bootstrap target and replay samples reduce temporal dependence.

> [!WARNING]
> For an actual terminal transition, omit the future value entirely. Otherwise the estimate includes rewards beyond the end of the task.

## Worked example

~~~math
Q(s,a)\leftarrow Q(s,a)+\alpha\left[r+\gamma\max_b Q(s',b)-Q(s,a)\right]
~~~

With reward 2, discount 0.9 and best next value 5, the target is 6.5. A truly terminal transition has target 2.

~~~python
def update(q, reward, next_best, terminal):
    target = reward if terminal else reward + .9 * next_best
    return q + .1*(target-q)
print(update(4, 2, 5, False), update(4, 2, 5, True))
~~~

~~~output
4.25 3.8
~~~

## Try it

Apply an update of rate 0.1 from Q=4. Distinguish time-limit truncation from termination.

## Check your reasoning

With continuation, the update is 4+0.1×(6.5−4)=4.25. For true termination it is 3.8. A time-limit truncation may still have future value if the underlying task continues.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Markov decision processes](../p7-11/README.md) · [Next — Policy gradients and actor-critic](../p7-13/README.md)
