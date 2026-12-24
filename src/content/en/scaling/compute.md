How much work is it to train a model? It is counted in **FLOPs**, floating-point operations: single additions or multiplications.

## A formula for the back of an envelope

For every token, each parameter takes part in about one multiplication and one addition in the forward pass. The [backward pass](/training/backpropagation) costs about twice as much. That makes $2 + 4 = 6$:

$$
C \approx 6 \times N \times D
$$

**Example GPT-3.** With 175 billion parameters and 300 billion tokens: $6 \cdot 1.75 \cdot 10^{11} \cdot 3 \cdot 10^{11} \approx 3.15 \cdot 10^{23}$. The paper itself reports $3.14 \cdot 10^{23}$.

## From FLOPs to days and money

:::widget TrainingCost

The utilisation is important. A GPU's data sheet states a peak that is never reached in practice. Waiting for memory and for other GPUs often costs more than half.

## Some known models

| Model | Year | Compute in FLOPs |
|---|---|---|
| GPT-3 175B | 2020 | $3.1 \times 10^{23}$ |
| Chinchilla 70B | 2022 | $5.9 \times 10^{23}$ |
| Llama 3.1 405B | 2024 | $3.8 \times 10^{25}$ |

From GPT-3 to Llama 3.1 405B, the factor is about 120. According to Epoch AI, the compute of leading models has grown about four- to fivefold each year since 2010.

:::note The final run is not the whole bill
Many smaller experiments, failed runs, data preparation and salaries come on top. Published costs usually refer to the last run only.
:::

:::quiz
You double both the number of parameters and the number of tokens. By how much does the compute grow?
- [ ] Twofold
- [x] Fourfold
- [ ] Sixfold
> $6 \cdot 2N \cdot 2D = 4 \cdot 6ND$.
:::

## Read the originals

- Brown and colleagues (2020), [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165), appendix D
- Epoch AI (2024), [Training compute of frontier AI models grows by 4-5x per year](https://epoch.ai/blog/training-compute-of-frontier-ai-models-grows-by-4-5x-per-year)
- Llama Team (2024), [The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
