Eighty years of history leave a few patterns that are useful when you read today's headlines.

## The bitter lesson

In a 2019 essay with that title, Richard Sutton argued that over the long run, general methods that make use of growing computation beat methods that build in human knowledge. Chess, Go, speech, vision and language all went the same way. The lesson is "bitter" because researchers put years of insight into systems that were then overtaken by simpler ones that scale.

It is an argument, not a law. Critics point out that convolution, attention and other human-designed structure were essential, and that computation is neither free nor unlimited.

## Old ideas return

| Idea | First appeared | Became central |
|---|---|---|
| Predict the next symbol | 1948 | 2018 |
| Weighted-sum neurons that learn | 1958 | 2012 |
| Backpropagation | 1970s | 1986, and again in 2012 |
| Learned word vectors | 1980s–2003 | 2013 |

An idea that fails may be wrong. It may also be waiting for enough data or faster chips.

## Forecasts are unreliable in both directions

In the 1950s translation was going to be solved within years. In the early 2000s, many considered neural networks a dead end. Both confident views were wrong. This is a good reason to be humble about predictions made today, optimistic or pessimistic.

## Understanding or imitation?

Turing's question from 1950 has not gone away. Does a system that predicts text well *understand* it? ELIZA shows how easily we are fooled. Modern models, unlike ELIZA, do build rich internal representations, but what these amount to is still an open research question.

:::key What to carry into the rest of the book
- **Attention** answers the bottleneck of sequence-to-sequence models.
- **Residual connections** answer the difficulty of training deep networks.
- **Embeddings** answer the sparsity of counting.
- **Next-token prediction** is Shannon's guessing game, at enormous scale.
:::

:::quiz
What does Sutton's "bitter lesson" claim?
- [ ] Neural networks are the only method worth studying
- [x] In the long run, general methods that scale with computation tend to win over built-in human knowledge
- [ ] Human feedback is unnecessary
> It is a claim about long-term trends, and there is a lively debate about how far it goes.
:::

## Read more

- Sutton (2019), *The Bitter Lesson*
