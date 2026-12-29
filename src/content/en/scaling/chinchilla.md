Suppose your budget is fixed. A model twice as large can then read only half as much text. Where is the best balance? In 2022 Jordan Hoffmann and colleagues at DeepMind trained over 400 models to find out.

## One formula for size and data

They described the loss as the sum of three parts:

$$
L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}
$$

- $E$ is the floor that no model can go below.
- $A / N^{\alpha}$ is the penalty for a model that is too *small*.
- $B / D^{\beta}$ is the penalty for reading too *little*.

With a fixed budget, reducing one penalty raises the other. The best point lies where they are balanced.

:::widget ChinchillaBalance

## The rule of thumb

$$
D \approx 20 \times N
$$

About **20 tokens for each parameter**. A model with 7 billion parameters should read around 140 billion tokens. And when the budget grows, both should grow at the same rate, not mainly the model.

## The proof

DeepMind had previously trained *Gopher*, with 280 billion parameters and 300 billion tokens. With the *same* compute, they now trained **Chinchilla**: 70 billion parameters, four times smaller, and 1.4 trillion tokens. Chinchilla was better on almost every test, and cheaper to use as well.

| Model | Parameters | Tokens | Tokens per parameter |
|---|---|---|---|
| GPT-3 | 175 billion | 300 billion | 1.7 |
| Gopher | 280 billion | 300 billion | 1.1 |
| Chinchilla | 70 billion | 1,400 billion | 20 |

:::details Why was the earlier study wrong?
Kaplan's group had recommended putting most of an increase into the model. DeepMind suspected the learning rate: Kaplan's group had used one [schedule](/training/learning-rate) for all runs, whatever their length. Two later studies rebuilt the comparison and found other causes. The early models were small, and at that size it matters a lot whether the vocabulary tables and the last layer are counted, which Kaplan's group had left out. The warmup was also too long for the smallest models. With such points corrected, the results agree with Chinchilla.
:::

:::note About the numbers in the demo
It uses the constants of a 2024 re-analysis by Epoch AI, which corrected a mistake in the original fit. The rule of about 20 tokens per parameter was confirmed.
:::

:::quiz
You have a budget for 10 billion parameters and 50 billion tokens. What would Chinchilla recommend?
- [ ] An even larger model
- [x] A smaller model that reads more
- [ ] It is already balanced
> That is only 5 tokens per parameter. With 5 billion parameters and 100 billion tokens, the compute is the same and the ratio is 20.
:::

## Read the originals

- Hoffmann and colleagues (2022), [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556)
- Besiroglu and colleagues (2024), [Chinchilla Scaling: A Replication Attempt](https://arxiv.org/abs/2404.10102)
- Porian and colleagues (2024), [Resolving Discrepancies in Compute-Optimal Scaling of Language Models](https://arxiv.org/abs/2406.19146)
- Pearce & Song (2024), [Reconciling Kaplan and Chinchilla Scaling Laws](https://arxiv.org/abs/2406.12907)
