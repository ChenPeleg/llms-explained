A token is just a number, like 9906. The number says nothing about the meaning: token 9907 is not "similar" to 9906. An **embedding** fixes this. It gives each token a list of numbers, a *vector*, chosen so that tokens with related meanings get similar vectors.

## A map of meaning

Below are real word vectors, learned from billions of words by a method called GloVe. Nobody told the algorithm that these are animals and those are cities.

:::widget WordMap

Each word really has 100 numbers. The map flattens them to 2, which keeps only about a quarter of the variation between these words, so distances on it are approximate. The list of neighbours uses all 100.

## The idea behind it

How can a machine learn meaning from text alone? By watching the company words keep. "Coffee" and "tea" both appear near *cup*, *drink* and *morning*. If two words appear in the same surroundings, they probably mean similar things. This is the [distributional hypothesis](/history/statistical-nlp), and all word vectors rest on it.

## What this chapter covers

:::steps
### From one-hot to dense
Why the obvious encoding fails, and how a [table of vectors](/embeddings/embedding-table) replaces it.
### Learning meaning
[Word2Vec](/embeddings/word2vec), the surprising [arithmetic of words](/embeddings/analogies), how [similarity](/embeddings/cosine-similarity) is measured, and the [biases](/embeddings/bias) that come along.
### Meaning in context
Why modern models give a word a [different vector in each sentence](/embeddings/contextual-embeddings), and how [whole sentences](/embeddings/sentence-embeddings) get one.
### Order
How a model knows [which word came first](/embeddings/positional-encodings), and how [RoPE](/embeddings/rope) does it today.
:::

:::key In one sentence
An embedding turns "which token is it?" into "where is it in the space of meanings?"
:::

:::quiz
What makes two words get similar vectors?
- [ ] They are spelled similarly
- [x] They appear in similar contexts
- [ ] They have nearby token numbers
> Spelling and token numbers play no role. "Coffee" and "tea" are neighbours because they are used in the same way.
:::
