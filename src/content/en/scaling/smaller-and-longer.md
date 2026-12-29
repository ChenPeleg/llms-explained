[Chinchilla](/scaling/chinchilla) answers the question: what is the best model for a given *training* budget? But a model is trained once and then used, perhaps by millions of people. A smaller model saves money on every single answer.

## Look at the numbers

| Model | Parameters | Tokens | Tokens per parameter |
|---|---|---|---|
| Chinchilla | 70 billion | 1.4 trillion | 20 |
| LLaMA 7B (2023) | 7 billion | 1 trillion | 143 |
| Llama 2 7B (2023) | 7 billion | 2 trillion | 286 |
| Llama 3 8B (2024) | 8 billion | 15 trillion | 1,875 |

The later models read about seven to ninety times more than the rule suggests. That is not a mistake. It is a different goal.

## Add training and use together

Training costs about $6ND$. Writing or reading $T$ tokens afterwards costs about $2NT$. To reach a certain quality, one can choose a large model with little data or a small one with a lot. Which is cheaper in total?

:::widget LifetimeCost

With no use at all, the Chinchilla recipe wins. The more the model is used, the more worthwhile it is to train a smaller one for longer.

## Is there a limit?

Yes. Returns diminish on this path too: a small model that has read 10 trillion tokens gains little from the next trillion. There is a quality that a given size cannot reach, however long it reads. In the demo, that is the point where the required number of tokens shoots up.

:::note Distillation: another way to small models
A small model can also learn from a large one, by imitating its answers or its complete probability distributions. Many good small models are created with the help of a large sibling.
:::

:::quiz
You train a model for a one-off study and use it only a little. What is the best choice?
- [x] Close to the Chinchilla ratio
- [ ] As small as possible, with very much data
- [ ] As large as possible, with very little data
> When use hardly costs anything, only the training budget counts.
:::

## Read the originals

- Touvron and colleagues (2023), [LLaMA: Open and Efficient Foundation Language Models](https://arxiv.org/abs/2302.13971)
- Sardana and colleagues (2023), [Beyond Chinchilla-Optimal](https://arxiv.org/abs/2401.00448)
