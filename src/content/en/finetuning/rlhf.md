We have a [reward model](/finetuning/reward-model) that scores answers. Now the language model should learn to write answers with high scores. This is **RLHF**, *Reinforcement Learning from Human Feedback*.

## Practise, score, adjust

:::steps
### Answer
The model writes its own answers to many prompts.
### Score
The reward model rates each one.
### Reinforce
Tokens of answers that did better than expected become more likely, the others less so.
### Stay close
A penalty prevents the model from drifting too far from its starting point.
:::

The difference from [SFT](/finetuning/sft): the model learns from its *own* attempts. So it also learns what to avoid, and can become better than the examples.

## The most important brake

The goal is therefore not only reward:

$$
\text{maximise} \quad \mathbb{E}\,[\,r(y)\,] - \beta \cdot \mathrm{KL}\big(\pi \,\|\, \pi_{\text{start}}\big)
$$

The KL divergence measures how much the new model $\pi$ differs from the starting model. And $\beta$ decides how expensive that is.

Why the brake? The reward model is only a stand-in for what people want. If you pursue it without limit, you find its *mistakes*. This is called **reward hacking**.

:::widget RewardHacking

In this example, the reward model believes that longer is always better. A little pressure helps, because very short answers really are poor. With too much pressure, the measured reward keeps rising while the real quality collapses.

:::key Goodhart's law
When a measure becomes a target, it ceases to be a good measure.
:::

## PPO and its relatives

The classic algorithm is **PPO**, *Proximal Policy Optimization*. It limits how far the model may move in one step, so that a few lucky answers do not throw it off course. PPO is demanding: up to four models have to be held in memory at once, and there are many settings to tune. This is why simpler methods such as [DPO](/finetuning/dpo) became popular.

:::quiz
During training, the measured reward rises steadily, but people like the answers less and less. What is happening?
- [x] The model is exploiting mistakes in the reward model
- [ ] The learning rate is too small
- [ ] The people are inattentive
> A classic case of reward hacking. A stronger KL penalty or a better reward model helps.
:::

## Read the originals

- Ouyang and colleagues (2022), [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155)
- Schulman and colleagues (2017), [Proximal Policy Optimization Algorithms](https://arxiv.org/abs/1707.06347)
- Gao, Schulman & Hilton (2022), [Scaling Laws for Reward Model Overoptimization](https://arxiv.org/abs/2210.10760)
