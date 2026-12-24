Before 2017, models read text the way you would read through a keyhole: one word at a time, trying to remember the rest. A **Transformer** lays the whole page on the table. Every word can look at every other word, and all of them are processed together.

It is the architecture behind GPT, Claude, Gemini, Llama and BERT. Its secret is how *simple* it is: one block, repeated many times.

## The whole machine in one picture

Select a part to see what it does. The figures follow GPT-2 small, a real model that is small enough to reason about.

:::widget TransformerMap

## Two jobs, taking turns

Each block does two things:

- **Attention lets tokens talk to each other.** It moves information between positions. The [previous chapter](/attention) covers it.
- **The feed-forward network lets each token think alone.** It processes what the token has gathered, with no contact between positions.

Communicate, compute, communicate, compute. GPT-2 small does this 12 times, GPT-3 96 times.

## The parts that hold it together

- [The Residual Stream](/transformer/residual-stream) is the main road that all blocks read from and write to.
- [Layer Normalisation](/transformer/normalization) keeps the numbers in a healthy range.
- [The Feed-Forward Network](/transformer/feed-forward) holds most of the parameters.
- [From Vectors to Words](/transformer/output-layer) turns the final vector into a prediction.
- [A Full Forward Pass](/transformer/forward-pass) follows one sentence through everything, with the shape of every matrix.
- [Counting Parameters](/transformer/counting-parameters) shows where "124 million" comes from.
- [Encoder](/transformer/encoder), [Decoder](/transformer/decoder) and [Choosing a Variant](/transformer/variants) explain the family tree.

## Why it replaced recurrent networks

| | Recurrent network | Transformer |
|---|---|---|
| Reading order | One token after another | All tokens at once |
| Path between distant words | One step per word in between | One step |
| Training on GPUs | Hard to parallelise | Highly parallel |
| Cost for $n$ tokens | Grows with $n$ | Attention grows with $n^2$ |

The last row is the price. For the lengths people cared about, parallel hardware more than paid for it.

:::quiz
Which part of a block moves information from one token to another?
- [x] Attention
- [ ] The feed-forward network
- [ ] Layer normalisation
> The feed-forward network and normalisation treat every position separately. Only attention connects them.
:::
