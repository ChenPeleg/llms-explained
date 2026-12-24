A weight such as 0.0837261 needs 16 bits. Would "about 0.08" do as well? Astonishingly often: yes. **Quantization** rounds the weights to a few permitted values, and so makes the model two to four times smaller.

## Rounding with a ruler

Imagine a ruler with only a few marks. Every weight moves to the nearest one. With $b$ bits, there are $2^b$ marks, for 4 bits only 16.

$$
q = \text{round}\!\left(\frac{w}{s}\right) \qquad\qquad \hat{w} = s \cdot q \qquad\qquad s = \frac{\max |w|}{2^{b-1} - 1}
$$

Only the small whole number $q$ is stored, and *one* step size $s$ for many weights together.

## An example with 4 bits

The weights are $0.9$, $-0.3$, $0.1$ and $0.05$. The largest one is 0.9, so $s = 0.9 / 7 \approx 0.129$.

| Weight | Divided by $s$ | Stored | Restored |
|---|---|---|---|
| 0.90 | 7.00 | 7 | 0.90 |
| −0.30 | −2.33 | −2 | −0.26 |
| 0.10 | 0.78 | 1 | 0.13 |
| 0.05 | 0.39 | 0 | 0.00 |

Each individual number is a little wrong. But a layer adds up thousands of products, and the errors, sometimes up and sometimes down, largely cancel each other out.

:::widget QuantizeLab

Try the outlier: *one* huge weight stretches the ruler, and all the others have to share a few marks. Small groups, each with its own step size, limit the damage to one group. This is the most important trick in practice.

## How far can you go?

| Bits | Effect on quality, as a rule of thumb |
|---|---|
| 8 | Hardly measurable |
| 4 | Small loss, the most popular compromise |
| 3 | Clearly noticeable |
| 2 | Usually heavy damage |

For a fixed amount of memory, a large model with 4 bits is usually better than a small one with 16. In a broad comparison by Tim Dettmers and Luke Zettlemoyer, 4 bits were almost always the best choice.

:::quiz
A model has 70 billion parameters. How much memory do the weights need with 4 bits?
- [ ] 280 GB
- [ ] 140 GB
- [x] 35 GB
> 4 bits are half a byte: $70 \cdot 0.5 = 35$ gigabytes. The step sizes add a little.
:::

## Read the originals

- Dettmers and colleagues (2022), [LLM.int8()](https://arxiv.org/abs/2208.07339)
- Dettmers & Zettlemoyer (2022), [The Case for 4-bit Precision](https://arxiv.org/abs/2212.09720)
