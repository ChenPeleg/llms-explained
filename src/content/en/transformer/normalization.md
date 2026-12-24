After dozens of additions, the numbers in the residual stream could grow very large or drift off centre. Layers would then receive inputs unlike anything they saw before, and training could blow up. **Normalisation** brings each vector back to a standard size before it is used.

## Layer normalisation

For each token separately, take its vector, subtract the mean and divide by the standard deviation:

$$
\text{LayerNorm}(x) = \gamma \odot \frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}} + \beta
$$

$\mu$ and $\sigma^2$ are the mean and variance of that one vector. $\epsilon$ is a tiny number that prevents division by zero. $\gamma$ and $\beta$ are learned, so the model can choose the scale it prefers.

An example with $x = (2, 4, 6, 8)$: the mean is 5 and the variance is 5, so the result is about $(-1.34, -0.45, 0.45, 1.34)$. Now try $(20, 40, 60, 80)$. The answer is the same: normalisation keeps the *pattern* and discards the overall size.

:::widget LayerNormDemo

:::details Why not batch normalisation?
Batch normalisation, popular in image models, uses statistics computed across the examples in a batch. For text that is awkward: sentences have different lengths, batches may be small, and while generating there may be only one example. Layer normalisation depends only on the token itself.
:::

## Before or after?

The original Transformer normalised *after* adding (post-norm). GPT-2 and most models since normalise *before* each sub-layer (pre-norm):

| | Formula | Character |
|---|---|---|
| Post-norm (2017) | $\text{Norm}(x + F(x))$ | Needs a careful learning-rate warm-up; harder to train when deep |
| Pre-norm (common today) | $x + F(\text{Norm}(x))$ | The residual path stays clean; training is more stable |

In pre-norm, nothing sits on the main road itself. One extra normalisation is applied at the very end.

## RMSNorm: doing less

Llama and many other recent models use a simpler version that skips the mean and only divides by the root mean square:

$$
\text{RMSNorm}(x) = \gamma \odot \frac{x}{\sqrt{\frac{1}{d}\sum_i x_i^2 + \epsilon}}
$$

It works about as well and is a little cheaper.

:::quiz
You multiply every number in a token's vector by 10. What does LayerNorm output (ignoring the tiny $\epsilon$)?
- [ ] A vector ten times larger
- [x] The same vector as before
- [ ] All zeros
> The mean and the standard deviation also grow tenfold, so the factor cancels.
:::

## Read the originals

- Ba, Kiros & Hinton (2016), [Layer Normalization](https://arxiv.org/abs/1607.06450)
- Xiong and colleagues (2020), [On Layer Normalization in the Transformer Architecture](https://arxiv.org/abs/2002.04745)
- Zhang & Sennrich (2019), [Root Mean Square Layer Normalization](https://arxiv.org/abs/1910.07467)
