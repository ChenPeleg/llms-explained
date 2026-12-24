To improve, a model must know how wrong it is, as a single number. For language models that number is the **cross-entropy loss**, and it measures *surprise*.

## Surprise as a number

Look only at the probability $p$ the model gave to the token that really came next:

$$
\text{loss} = -\ln p
$$

| Probability of the right token | Loss |
|---|---|
| 1.0 | 0 |
| 0.5 | 0.69 |
| 0.1 | 2.30 |
| 0.01 | 4.61 |
| 0.0001 | 9.21 |

Being right with confidence costs nothing. Being hesitant costs a little. Being confident and *wrong* costs a lot. For a text, we take the average over all tokens.

:::widget LossExplorer

## Perplexity

Loss is hard to picture, so people often report its exponential:

$$
\text{perplexity} = e^{\text{loss}}
$$

A perplexity of 20 means that the model is, on average, as unsure as if it had to choose between 20 equally likely tokens.

## A useful sanity check

Before training, a model with 50,257 tokens should consider all of them about equally likely. Its loss should therefore be near $\ln 50257 \approx 10.8$. If a new model starts far above that, something is wrong with its initialisation. Engineers check this first.

## What loss does not tell you

- **It cannot be compared across tokenizers.** A model with bigger tokens predicts fewer, harder tokens.
- **It is not zero, ever.** Language contains real choices. "I had ... for breakfast" has many good continuations.
- **Low loss is not the same as helpful.** It measures imitation of the data, not truth, safety or usefulness. Those need [other tests](/finetuning).

:::quiz
The model gives the correct token a probability of 0.5, then training raises it to 1.0. What happens to the loss?
- [ ] It doubles
- [x] It drops from about 0.69 to 0
- [ ] It drops by exactly half
> $-\ln 0.5 \approx 0.69$ and $-\ln 1 = 0$.
:::

## Read the originals

- Shannon (1951), [Prediction and Entropy of Printed English](https://doi.org/10.1002/j.1538-7305.1951.tb01366.x)
