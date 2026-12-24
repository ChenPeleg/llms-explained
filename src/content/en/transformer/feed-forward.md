Attention gets the fame, but in most Transformers the **feed-forward network** (FFN, also called MLP) holds about two thirds of the parameters. While attention gathers information, the FFN works out what to make of it.

## Expand, bend, compress

It is a small two-layer network applied to every token separately, with the same weights each time:

$$
\text{FFN}(x) = W_2 \; \phi(W_1 x + b_1) + b_2
$$

:::steps
### Expand
$W_1$ takes the vector from 768 numbers to 3,072, four times wider. Each of the 3,072 *neurons* asks one question about the input.
### Bend
The activation function $\phi$ silences the neurons whose answer is negative or weak, and passes on the strong ones.
### Compress
$W_2$ goes back to 768 numbers. Each active neuron adds its own contribution to the residual stream.
:::

## Why the bend is essential

Without $\phi$, two matrix multiplications in a row equal a single one. Stacking layers would add nothing. The non-linearity is what makes depth worthwhile.

Compare the common choices:

:::widget ActivationExplorer

- **ReLU** cuts off everything negative. Simple and fast.
- **GELU** is a smooth relative, used in GPT-2 and BERT.
- **SiLU** (also called Swish) looks similar. Llama combines it with a *gate* in a design called **SwiGLU**: one part of the network decides how much of another part to let through.

$$
\text{SwiGLU}(x) = W_2 \left( \text{SiLU}(W_1 x) \odot W_3 x \right)
$$

SwiGLU has three matrices instead of two, so models usually make them narrower (about 2.7 times the width instead of 4) to keep the size equal.

## Is this where facts live?

Geva and colleagues (2020) suggested seeing the FFN as a memory. Each row of $W_1$ is a *key* that detects a pattern in the input, and the matching column of $W_2$ is a *value* that nudges the prediction. They found neurons that respond to recognisable patterns, such as phrases about television shows.

Later work managed to edit specific facts by changing FFN weights. Still, knowledge is not stored neatly with one fact per neuron. Most neurons respond to several unrelated things.

:::quiz
What would happen if you removed the activation function from the FFN?
- [ ] Tokens would start to exchange information
- [x] The two layers would collapse into a single linear one
- [ ] The network would need more memory
> $W_2(W_1 x)$ is the same as $(W_2 W_1)x$: one matrix, however wide the middle was.
:::

## Read the originals

- Geva and colleagues (2020), [Transformer Feed-Forward Layers Are Key-Value Memories](https://arxiv.org/abs/2012.14913)
- Shazeer (2020), [GLU Variants Improve Transformer](https://arxiv.org/abs/2002.05202)
- Meng and colleagues (2022), [Locating and Editing Factual Associations in GPT](https://arxiv.org/abs/2202.05262)
