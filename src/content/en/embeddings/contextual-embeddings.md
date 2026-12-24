"I sat on the **bank** of the river." "The **bank** approved my loan." One word, two meanings, and [Word2Vec](/embeddings/word2vec) has only one vector for both. Modern models solve this by letting the vector *change* with the sentence.

## From one vector to many

In a Transformer, a token starts with the same row of the [embedding table](/embeddings/embedding-table) every time. Then each layer adds information from the other tokens through [attention](/attention). By the last layer, *bank* near *river* and *bank* near *loan* are clearly different vectors.

The starting vector is called a **static** embedding. The vectors after each layer are called **contextual** embeddings, or hidden states.

## Imitate it with your own hands

This demo does something very crude: it blends the static vector of a word with the average of a few context words. There is no attention and no learning. Yet the meaning already moves in the right direction:

:::widget ContextMixer

A real model does this far better. It does not average blindly. Attention decides *which* words matter, and it does so again in each layer.

## A short history

- **ELMo** (2018) took its vectors from LSTMs that read the sentence in both directions. Adding them improved almost every language task of the time.
- **BERT** (2018) did it with a Transformer and quickly replaced it.
- **GPT**-style models produce contextual vectors too. Since they read left to right, each token's vector depends only on what came *before* it.

## What do the layers contain?

Research that probes the layers of BERT-like models finds a rough progression. Early layers are close to the word itself, middle layers hold a lot of grammar, and later layers hold more of the meaning in this sentence. The boundaries are soft.

:::quiz
In "The bank is on the river bank", how many different vectors does "bank" have in the last layer of a Transformer?
- [ ] One, since it is the same token
- [x] Two, one for each occurrence
- [ ] None, since ambiguous words are removed
> Each position has its own vector, shaped by its surroundings and by its place in the sentence.
:::

## Read the originals

- Peters and colleagues (2018), [Deep Contextualized Word Representations](https://arxiv.org/abs/1802.05365)
- Ethayarajh (2019), [How Contextual are Contextualized Word Representations?](https://arxiv.org/abs/1909.00512)
- Tenney, Das & Pavlick (2019), [BERT Rediscovers the Classical NLP Pipeline](https://arxiv.org/abs/1905.05950)
