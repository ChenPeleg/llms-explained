After the last block, every token has a vector of 768 numbers. But we want a word. The final step turns that vector into a probability for every entry in the vocabulary.

## Score every word

Multiply the final vector $h$ by a matrix with one row per vocabulary entry. In GPT-2 that is 50,257 rows:

$$
\text{logits} = W_U \, h \qquad\qquad p = \text{softmax}(\text{logits})
$$

Each result is a *logit*: a raw score for one candidate token. It is a dot product, so it asks "how well does this state match that word?" [Softmax](/attention/scaling) turns the scores into probabilities.

This step has several names in the literature: the *unembedding*, the *language-model head* or the *output projection*.

## Weight tying: one table, two uses

The model also has a table at the *entrance*, which turns each token into a vector: the embedding matrix. It has exactly the same shape. Many models, GPT-2 among them, use the same matrix for both:

- on the way in, look up the row of the token;
- on the way out, compare the final vector with every row.

This makes sense: a word's meaning as an input and as an output are closely related. It also saves a lot. In GPT-2 small, the table holds 38.6 million of 124 million parameters. Large models often keep two separate tables, because at their size the saving matters less.

## Which position do we read?

The model produces a prediction at *every* position. In training all of them are used, each scored against the token that really came next. When generating, only the prediction at the *last* position matters.

## Peeking at the middle: the logit lens

Since every block adds to the same stream, you can apply the output layer early, after block 3 or block 7, and read what the model "would say" at that point. This trick is called the **logit lens**. In GPT-2, early layers often give nonsense, middle layers give words of the right kind, and the final answer sharpens toward the end.

:::warning A limited view
Middle layers were never trained to be read this way. What the lens shows is a hint about the model's progress, not a transcript of its thoughts.
:::

:::quiz
GPT-2 small has a vocabulary of 50,257 and vectors of 768 numbers. How many logits does it compute for one position?
- [ ] 768
- [x] 50,257
- [ ] 768 × 50,257
> One score for each token in the vocabulary. The matrix that produces them has 768 × 50,257 entries.
:::

## Read the originals

- Press & Wolf (2016), [Using the Output Embedding to Improve Language Models](https://arxiv.org/abs/1608.05859)
- Belrose and colleagues (2023), [Eliciting Latent Predictions from Transformers with the Tuned Lens](https://arxiv.org/abs/2303.08112)
