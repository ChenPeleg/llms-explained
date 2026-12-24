Writing tokens one by one wastes a GPU, as [the previous page](/inference/latency) showed. *Checking* several tokens at once costs hardly more than writing one. **Speculative decoding** turns this into speed, without changing the result.

## A fast assistant and a careful expert

:::steps
### Draft
A small, fast model writes the next few tokens, for example four.
### Check
The large model reads all four *in a single pass* and calculates what it would have said at each position.
### Accept
Keep the draft up to the first token that is rejected.
### Correct
Replace the rejected token with one from the large model, and start the next draft from there.
:::

Much of any text is easy. After "Once upon a", even a tiny model knows how to continue. The large model is needed for the difficult spots.

:::widget SpeculativeDecoding

## How much does it help?

If each draft token is accepted with probability $a$, and $k$ tokens are drafted, one pass of the large model yields on average

$$
1 + a + a^2 + \dots + a^k = \frac{1 - a^{k+1}}{1 - a}
$$

tokens. With $a = 0.8$ and $k = 4$ that is about 3.4 instead of 1. The draft model costs some time too, so the real gain is often two- to threefold.

## Why the quality stays the same

This is not an approximation. A draft token with probability $q$ in the small model and $p$ in the large one is accepted with probability $\min(1, p/q)$. When it is rejected, a new token is drawn from the leftover part of the large model's distribution. One can prove that the final output follows *exactly* the distribution of the large model.

:::details Without a second model
The drafts can come from elsewhere: from extra output heads on the large model itself (Medusa), or simply from text that already appears in the prompt. The latter works very well for editing code, where most of it stays the same.
:::

:::quiz
The draft model is very poor and is almost always rejected. What happens?
- [ ] The answers get worse
- [x] The answers stay just as good, but the speed gain disappears
- [ ] The large model learns from the small one
> The large model has the final say on every token. A bad draft costs only time.
:::

## Read the originals

- Leviathan, Kalman & Matias (2022), [Fast Inference from Transformers via Speculative Decoding](https://arxiv.org/abs/2211.17192)
- Chen and colleagues (2023), [Accelerating Large Language Model Decoding with Speculative Sampling](https://arxiv.org/abs/2302.01318)
- Cai and colleagues (2024), [Medusa](https://arxiv.org/abs/2401.10774)
