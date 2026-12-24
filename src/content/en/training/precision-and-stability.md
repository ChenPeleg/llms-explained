Training a large model runs for weeks on thousands of machines. One number that becomes infinite can ruin everything. Much of the craft lies in keeping the numbers healthy, while using as few bits for them as possible.

## Fewer bits

Computers can store a number in different sizes:

| Format | Bits | Largest value | Precision |
|---|---|---|---|
| FP32 | 32 | about $3 \times 10^{38}$ | about 7 digits |
| FP16 | 16 | 65,504 | about 3 digits |
| BF16 | 16 | about $3 \times 10^{38}$ | about 2 digits |

Half the bits means half the memory and much faster arithmetic. FP16 has a problem: small gradients turn into zero and large values into infinity. **BF16** keeps the *range* of FP32 and gives up precision instead. Neural networks tolerate rough numbers well, but not infinite ones.

**Mixed precision** combines the two. Fast calculations run in 16 bits, while a master copy of the weights stays in 32 bits. Otherwise tiny updates would be rounded away: in BF16, $1 + 0.001$ is still 1.

## Gradient clipping

Now and then a strange batch produces a huge gradient. Clipping limits its length:

$$
g \leftarrow g \cdot \min\!\left(1, \frac{c}{\lVert g \rVert}\right)
$$

The direction stays, only the length is cut to at most $c$, often 1.0. It costs almost nothing and prevents many disasters.

## A good start

If the initial random weights are too large, values explode from layer to layer. If they are too small, they fade away. Initialisation chooses their spread so that the signal keeps about the same size. [Residual connections](/transformer/residual-stream) and [normalisation](/transformer/normalization) keep it that way.

## When things go wrong anyway

- **Loss spikes:** return to the last saved state, skip the suspicious batch, or lower the learning rate.
- **Broken hardware:** with thousands of GPUs, failures are routine. During the 54 days of one Llama 3 405B run, Meta counted 419 unexpected interruptions.
- **Checkpoints:** the entire state is saved regularly, so that only little work is lost.

Meta published the logbook of its OPT-175B training, a rare and entertaining look at how messy this is in reality.

:::quiz
Why is BF16 often preferred over FP16 for training?
- [ ] It has more precise digits
- [x] It covers a much larger range, so values rarely overflow or vanish
- [ ] It uses fewer bits
> Both have 16 bits. BF16 spends more of them on the exponent and fewer on the digits.
:::

## Read the originals

- Micikevicius and colleagues (2017), [Mixed Precision Training](https://arxiv.org/abs/1710.03740)
- Zhang and colleagues (2022), [OPT: Open Pre-trained Transformer Language Models](https://arxiv.org/abs/2205.01068)
- Llama Team (2024), [The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783), section 3.3
