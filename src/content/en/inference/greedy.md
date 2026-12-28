The simplest rule: always take the most likely token. This is **greedy decoding**.

$$
\text{next} = \arg\max_t \; p(t \mid \text{text so far})
$$

No randomness, no settings, and nearly the same answer every time.

## Where it shines

When there is one right answer, greedy decoding is a good choice: extracting a date from a letter, classifying a message, a short calculation. Variety would only add mistakes.

## Where it disappoints

**It is short-sighted.** The best first word does not always lead to the best sentence. Greedy decoding never reconsiders. [Beam search](/inference/beam-search) shows an example.

**It gets stuck.** In long texts, greedy output tends to fall into loops, repeating a phrase over and over. The more often a phrase has appeared, the more probable the model finds it. We look at this in [Repetition](/inference/repetition).

**It is bland.** Ari Holtzman and colleagues compared human text with model output in 2019. People do *not* always pick the most predictable word. Human text jumps between expected and surprising words, while text that maximises probability is flat and unnatural.

:::note Is greedy decoding always repeatable?
In theory yes. In practice, large systems can still give slightly different answers. Computers round when adding numbers, and the rounding depends on the order of the additions. That order may change with the other requests processed at the same time. When two tokens are almost tied, this tiny difference decides.
:::

## The trap in numbers

A model has to choose between two first words. After each one, it is differently sure of how to go on:

| First word | Probability | Best second word | Both together |
|---|---|---|---|
| "A" | 0.6 | 0.3 | 0.18 |
| "The" | 0.4 | 0.9 | 0.36 |

Greedy decoding takes "A", because 0.6 is more than 0.4. It can no longer find the sentence that is twice as probable. At every single step it did the best thing, and still it did not get the best result.

:::quiz
For which task is greedy decoding best suited?
- [ ] Suggesting ten names for a café
- [x] Reading the total amount from an invoice
- [ ] Writing a poem
> There is one correct answer, and variety is not wanted.
:::

## Read the originals

- Holtzman and colleagues (2019), [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751)
