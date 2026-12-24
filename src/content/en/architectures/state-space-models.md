[Attention](/attention) keeps everything: each word ever read remains available, and the memory grows and grows. Human beings read differently. We remember a *summary* and update it with every sentence. **State space models** revive this idea, which once drove [recurrent networks](/pre-transformer-techniques/rnn).

## A memory of fixed size

The model carries along a state $h$, a vector whose size never changes. For each token, it is updated:

$$
h_t = A \, h_{t-1} + B \, x_t \qquad\qquad y_t = C \, h_t
$$

A thousand or a million tokens: the memory stays the same, and each step takes equally long. The disadvantage is just as clear. Whatever no longer fits in the state is gone.

## The trouble with fading

If $A$ is fixed, everything fades at the same speed. An important number at the beginning is drowned out by the chatter that follows. **Mamba** (2023) makes the update *selective*: for each token, the model decides how much to write and how much to keep.

:::widget SelectiveMemory

## Why not simply an RNN?

Two things are better than in the old recurrent networks:

- **Parallel training.** Without the non-linear step in the state update, a whole sequence can be calculated in parallel by clever regrouping. RNNs had to work step by step, which made them slow on GPUs.
- **Stable memory.** The matrix $A$ is structured so that signals neither explode nor vanish over thousands of steps.

## Strengths and limits

State space models are very fast on long sequences such as audio or DNA, and write with constant memory. But they are weaker at looking something up *word for word*, for example a telephone number from page 3. That is exactly what attention does best.

So many recent models are **hybrids**: mostly Mamba layers or other economical ones, with a layer of real attention every now and then. Examples are Jamba, developed in Israel, and several more recent model families.

:::quiz
What is the main difference from attention?
- [ ] There are no parameters
- [x] The memory has a fixed size, no matter how long the text is
- [ ] The text is read backwards
> Attention stores keys and values for every token. A state space model stores only the current state.
:::

## Read the originals

- Gu, Goel & Ré (2021), [Efficiently Modeling Long Sequences with Structured State Spaces](https://arxiv.org/abs/2111.00396)
- Gu & Dao (2023), [Mamba](https://arxiv.org/abs/2312.00752)
- Lieber and colleagues (2024), [Jamba](https://arxiv.org/abs/2403.19887)
