In 2013 a team at Google led by Tomas Mikolov published **Word2Vec**: a tiny neural network that learned excellent word vectors from billions of words in about a day. Its secret was to make the task as simple as possible.

## The game: guess the neighbours

Slide a window along the text. At each position there is one *centre* word and a few *context* words around it. There are two versions of the game:

- **Skip-gram**: given the centre word, predict the context words.
- **CBOW** (continuous bag of words): given the context words, predict the centre word.

See which training examples skip-gram extracts from a sentence:

:::widget SkipGramPairs

The labels cost nothing: the text itself provides them. This is *self-supervised learning*, the same principle that trains today's language models.

## The model

Every word gets two vectors: $v$ for when it is in the centre and $u$ for when it is context. The probability of a context word $o$ around a centre word $c$ is

$$
P(o \mid c) = \frac{e^{u_o \cdot v_c}}{\sum_{w} e^{u_w \cdot v_c}}
$$

That is the softmax of dot products. There are no hidden layers and no nonlinearity in between.

## Negative sampling: a clever shortcut

The sum in the denominator runs over the whole vocabulary, for every single training example. That is far too slow. Instead, the question is changed to yes or no: *is this pair real or invented?*

:::steps
### Take a real pair
"coffee" and "cup", from the text. Push the vectors together.
### Invent a few false pairs
"coffee" with random words, such as "coffee" and "parliament". Push the vectors apart.
### Move on
Only a handful of vectors change at each step, instead of a million.
:::

## A cousin: GloVe

A year later, Stanford's **GloVe** first counted how often every pair of words occurs together in the entire corpus, and then fitted vectors to those counts. The results are similar. The vectors in this chapter's demos are GloVe vectors.

## Its limit

Word2Vec gives *one* vector per word. "Bank" gets a compromise between money and river. Fixing that took [contextual embeddings](/embeddings/contextual-embeddings).

:::quiz
Why does Word2Vec use random "negative" pairs?
- [ ] To teach the model rare words
- [x] To avoid computing a sum over the whole vocabulary at every step
- [ ] To make the vectors longer
> Without them, either every step is very expensive or, if only real pairs were used, all vectors would collapse together.
:::

## Read the originals

- Mikolov and colleagues (2013), [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781)
- Mikolov and colleagues (2013), [Distributed Representations of Words and Phrases](https://arxiv.org/abs/1310.4546)
- Pennington, Socher & Manning (2014), [GloVe](https://aclanthology.org/D14-1162/)
