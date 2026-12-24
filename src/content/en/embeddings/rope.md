**Rotary position embedding**, or RoPE, was proposed by Jianlin Su and colleagues in 2021 and is now the most common way to encode position. Its idea is geometric: do not *add* the position to the vector. *Rotate* the vector by it.

## Turning by position

Take two numbers of a query or key and see them as an arrow in the plane. For position $m$, turn the arrow by the angle $m\theta$:

$$
\begin{pmatrix} x_1' \\ x_2' \end{pmatrix} = \begin{pmatrix} \cos m\theta & -\sin m\theta \\ \sin m\theta & \cos m\theta \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix}
$$

The first token turns by $\theta$, the second by $2\theta$, the tenth by $10\theta$.

## The trick

The dot product of two arrows depends on the angle *between* them. If the query at position $m$ turned by $m\theta$ and the key at position $n$ by $n\theta$, the angle between them changed by $(m - n)\theta$. The absolute positions cancel, and only the **distance** remains.

:::widget RopeRotation

Move both tokens together and watch the score stay the same. Then change the distance.

## Many speeds

One angle would repeat itself: after a full turn, all looks as before. So the vector is divided into pairs, and each pair turns at its own speed, exactly like the [sine waves](/embeddings/positional-encodings). Fast pairs tell neighbours apart. Slow pairs measure long distances.

## Why it won

- **No parameters** to learn.
- **Length is preserved.** A rotation changes no vector's size.
- **It is applied inside attention**, to $Q$ and $K$ in every layer. The [residual stream](/transformer/residual-stream) stays free of position information.
- **It can be stretched.** To read longer texts than in training, one can slow the rotation. Methods such as position interpolation and YaRN do this, usually with a little extra training.

:::quiz
With RoPE, how does the score between a query at position 5 and a key at position 3 compare with the same pair at positions 105 and 103?
- [ ] It is much lower
- [x] It is the same
- [ ] It depends on the length of the text
> In both cases the distance is 2, so the relative rotation is identical.
:::

## Read the originals

- Su and colleagues (2021), [RoFormer: Enhanced Transformer with Rotary Position Embedding](https://arxiv.org/abs/2104.09864)
- Peng and colleagues (2023), [YaRN: Efficient Context Window Extension](https://arxiv.org/abs/2309.00071)
