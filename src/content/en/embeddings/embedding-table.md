Inside every language model sits a large table: one row per token, one column per dimension. Looking up a token's row is the very first thing the model does.

## Lookup is a matrix multiplication

Multiply a one-hot vector by a table $E$ and something nice happens. All rows are multiplied by 0 except one:

$$
(0, 1, 0) \begin{pmatrix} 0.2 & 0.9 \\ 0.7 & 0.1 \\ 0.4 & 0.5 \end{pmatrix} = (0.7, 0.1)
$$

The result is simply row number two. So an embedding layer *is* an ordinary neural-network layer applied to a one-hot input. In practice, the program skips the multiplication and reads the row directly.

## Where the numbers come from

Nobody writes them. The table starts out random and is [trained](/training) with the rest of the model:

:::steps
### Look up
The tokens of a training text select their rows.
### Predict
The vectors pass through the network, which predicts the next token.
### Measure
The prediction is compared with the real next token, giving a loss.
### Adjust
Gradients flow back, all the way into the rows that were used, and nudge them a little.
:::

After billions of such nudges, tokens that play similar roles have ended up close together. No one asked for that. It is simply useful for making good predictions.

## How big is the table?

| Model | Vocabulary | Dimensions | Numbers in the table |
|---|---|---|---|
| BERT-base | 30,522 | 768 | 23 million |
| GPT-2 small | 50,257 | 768 | 39 million |
| Llama 3 8B | 128,256 | 4,096 | 525 million |

## What do the dimensions mean?

Usually nothing you can name. There is no "is an animal" column. Meaning lies in *directions*, which are combinations of many columns.

A space with many dimensions also has room for a huge number of directions that are almost at right angles to one another. Models seem to use this to store more features than they have dimensions, an idea known as **superposition**.

:::quiz
What does an embedding layer do with token number 42?
- [ ] It computes a formula of the number 42
- [x] It returns row 42 of a learned table
- [ ] It searches the table for the most similar token
> It is a plain lookup. The intelligence is in the numbers, which training put there.
:::

## Read the originals

- Elhage and colleagues (2022), [Toy Models of Superposition](https://arxiv.org/abs/2209.10652)
