**Temperature** is a single number that decides how adventurous the choice is. It does not change what the model knows, only how strongly we follow its preferences.

## Divide before softmax

The scores are divided by $T$, then turned into probabilities:

$$
p_i = \frac{e^{z_i / T}}{\sum_j e^{z_j / T}}
$$

- $T < 1$ stretches the differences. The favourite becomes even stronger.
- $T = 1$ leaves the distribution as the model learned it.
- $T > 1$ shrinks the differences. Unlikely tokens get a real chance.

:::widget TemperatureLab

## Calculate one by hand

Two tokens have scores 2 and 1. The first one is favoured by a factor of $e^{(2-1)/T}$:

| Temperature | Factor | Probabilities |
|---|---|---|
| 0.5 | $e^{2} = 7.4$ | 88% and 12% |
| 1 | $e^{1} = 2.7$ | 73% and 27% |
| 2 | $e^{0.5} = 1.6$ | 62% and 38% |

The order never changes. At any temperature, the favourite remains the favourite.

## Temperature zero

Dividing by zero is impossible. In practice, $T = 0$ is simply defined as [greedy decoding](/inference/greedy): take the largest score.

## What should I set?

- **Facts, extraction, classification:** 0 to 0.3.
- **Everyday conversation:** around 0.7 to 1.
- **Brainstorming and fiction:** 1 or slightly more, ideally together with [top-p](/inference/top-k-top-p).

These are starting points, not laws. Models differ, and some providers recommend a fixed value or do not let you change it.

:::warning A low temperature does not mean the truth
A model that has learned something false will state it at temperature 0 with perfect consistency. Low temperature reduces *random* errors, not wrong beliefs.
:::

:::details Where does the name come from?
From physics. In a cold gas, particles sit almost entirely in the lowest energy state. In a hot gas, they spread over many states. The formula for this, the Boltzmann distribution, is the same as softmax with temperature.
:::

:::quiz
What happens when the temperature is raised from 1 to 1.5?
- [ ] The order of the tokens changes
- [x] The probabilities move closer together
- [ ] The model processes text faster
> Dividing by a larger number shrinks the differences between the scores. The order stays.
:::
