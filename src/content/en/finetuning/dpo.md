[RLHF](/finetuning/rlhf) needs a reward model, sampling and delicate reinforcement learning. In 2023 Rafael Rafailov and colleagues asked: is the detour necessary? Their answer is **DPO**, *Direct Preference Optimization*.

## The reward is already in the model

The goal of RLHF, reward minus KL penalty, has an exact solution on paper:

$$
\pi^*(y) \propto \pi_{\text{start}}(y) \cdot e^{r(y)/\beta}
$$

Turn that around, and the reward can be expressed by the model itself:

$$
r(y) = \beta \log \frac{\pi^*(y)}{\pi_{\text{start}}(y)} + \text{constant}
$$

In words: an answer has a high reward if the trained model finds it *more likely than the starting model did*. Put this into the loss of the [reward model](/finetuning/reward-model). The constant cancels out, because only differences count.

## What remains

$$
L = -\log \sigma\left( \beta \log \frac{\pi(y_w)}{\pi_{\text{start}}(y_w)} - \beta \log \frac{\pi(y_l)}{\pi_{\text{start}}(y_l)} \right)
$$

Make the preferred answer more likely and the rejected one less likely, each compared to the start. No reward model, no sampling, just an ordinary training run on pairs.

:::widget DpoExplorer

## Strengths and weaknesses

**Strengths.** Simple, stable, and with only two models in memory. That made it the favourite of the open-source community.

**Weaknesses.** It learns from a fixed collection of pairs, not from its own fresh attempts. And it pays attention only to the *difference*. The probability of the preferred answer may even fall, as long as that of the rejected one falls faster. You can create this case in the demo.

There are many variants, such as IPO, KTO (which needs only thumbs up or down instead of pairs) and ORPO.

## One pair in numbers

With $\beta = 1$, only two ratios count: how much more or less likely each answer has become.

| Situation | Preferred answer | Rejected answer | Loss |
|---|---|---|---|
| At the start | 2% | 4% | 0.69 |
| As hoped | 3% | 2% | 0.29 |
| Both fall | 1% | 0.5% | 0.22 |

The last row is the weakness from above. The preferred answer is now only *half* as likely as at the start, and still the loss is the lowest of all, because the rejected one fell to an eighth. The probability that was lost has moved to other answers that nobody has judged.

:::quiz
What does DPO not need?
- [ ] Pairs of better and worse answers
- [x] A separate reward model
- [ ] A copy of the starting model
> The reward is hidden in the ratio between the trained model and the starting model.
:::

## Read the originals

- Rafailov and colleagues (2023), [Direct Preference Optimization](https://arxiv.org/abs/2305.18290)
- Ethayarajh and colleagues (2024), [KTO](https://arxiv.org/abs/2402.01306)
