"A 7-billion-parameter model." Where does such a number come from? You can compute it yourself from four settings: the vocabulary size $V$, the width $d$, the number of layers $L$, and the context length.

## One block

| Part | Weights | Approximately |
|---|---|---|
| Attention: $W_Q$, $W_K$, $W_V$, $W_O$ | four matrices of $d \times d$ | $4d^2$ |
| Feed-forward: $W_1$, $W_2$ | $d \times 4d$ and $4d \times d$ | $8d^2$ |

Together that is $12d^2$ per block. Biases and normalisation add very little. The feed-forward network accounts for two thirds.

The number of heads does not appear. Heads only divide the same matrices differently.

## The whole model

$$
\text{parameters} \approx 12 \, L \, d^2 + V d
$$

For GPT-3, $L = 96$ and $d = 12288$: $12 \cdot 96 \cdot 12288^2 \approx 174$ billion. Add about 0.6 billion for the vocabulary and you arrive at the famous 175 billion.

:::widget ParameterCounter

Notice what happens when you change one setting at a time. Doubling the layers doubles the blocks. Doubling the *width* makes them four times bigger.

## From parameters to memory

Multiply by the bytes per number:

| Precision | Bytes per parameter | A 7B model needs |
|---|---|---|
| 32-bit float | 4 | 28 GB |
| 16-bit float | 2 | 14 GB |
| 8-bit | 1 | 7 GB |
| 4-bit | 0.5 | 3.5 GB |

This is for the weights alone. Running the model also needs room for the [KV-cache](/attention/kv-cache), and training needs several times more, for gradients and optimizer state.

## GPT-2 by hand

The smallest GPT-2 has $V = 50257$, $d = 768$, $L = 12$ and a context of 1,024 tokens:

| Part | Calculation | Result |
|---|---|---|
| Blocks | $12 \cdot 12 \cdot 768^2$ | 84.9 million |
| Vocabulary | $50257 \cdot 768$ | 38.6 million |
| Positions | $1024 \cdot 768$ | 0.8 million |
| Together | | 124.3 million |

The exact number is 124.4 million. The missing 0.1 million are biases and normalisation. Note how large the vocabulary is here: almost a third of the model. In GPT-3 it is less than half a percent, because the blocks grow with $d^2$ and the vocabulary only with $d$.

:::quiz
You double the width $d$ and keep everything else. What happens to the size of the blocks?
- [ ] It doubles
- [x] It becomes about four times larger
- [ ] It stays the same
> The matrices have $d$ on *both* sides, so their size grows with $d^2$.
:::
