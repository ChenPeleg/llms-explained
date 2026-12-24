We read one word at a time and keep in mind what came before. A **recurrent neural network** works the same way. It holds a *hidden state*, a vector that summarises everything read so far, and updates it at each word.

## One rule, used again and again

$$
h_t = \tanh(W h_{t-1} + U x_t)
$$

$x_t$ is the vector of the current word, $h_{t-1}$ the old state, $h_t$ the new one. The matrices $W$ and $U$ are the *same* at every step. That is why an RNN can read a text of any length with a fixed number of parameters.

In principle its memory is unlimited, a big promise compared with [n-grams](/pre-transformer-techniques/n-grams).

## The memory that fades

In practice, the state is rewritten at each word, and old information is washed out. Below, two copies of a tiny RNN read almost the same input. Only the *first* word is different. How long can you still tell them apart?

:::widget RnnMemory

With a small weight, the difference disappears within a few steps. That also has a consequence for training. If the first word does not influence the end, the end can teach nothing to the first word: the gradient *vanishes*.

## Vanishing and exploding

Training an RNN means sending the error backward through all the steps, multiplying by almost the same matrix each time:

- factors below 1: $0.9^{50} \approx 0.005$, the signal is gone;
- factors above 1: $1.1^{50} \approx 117$, the signal explodes.

Exploding gradients have a simple cure, still used today: if the gradient is too long, shorten it. This is *gradient clipping*. Vanishing gradients needed a new architecture: the [LSTM](/pre-transformer-techniques/lstm).

## Slow by nature

$h_{100}$ cannot be computed before $h_{99}$. A GPU can do thousands of calculations at once, but here it must wait for each step. That limitation, more than quality, is what drove people to look for something else.

:::quiz
Why does an RNN have the same number of parameters for a text of 10 words and one of 1,000?
- [ ] It ignores everything after the tenth word
- [x] The same matrices are reused at every step
- [ ] Longer texts are compressed first
> The rule is identical at each step. Only the state changes.
:::

## Read the originals

- Elman (1990), [Finding Structure in Time](https://doi.org/10.1207/s15516709cog1402_1)
- Pascanu, Mikolov & Bengio (2013), [On the Difficulty of Training Recurrent Neural Networks](https://arxiv.org/abs/1211.5063)
