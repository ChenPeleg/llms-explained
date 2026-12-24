So far every *token* had a vector. For search, clustering and recommendations we want one vector for a whole sentence or paragraph, so that texts with the same meaning end up close, even when they share no words.

## From many vectors to one

The usual ways of combining the token vectors:

- **Mean pooling**: take their average. Simple and surprisingly good.
- **A special token**: use the vector of `[CLS]`, which can see the whole text.
- **The last token**: natural for GPT-style models, where only the last one has seen everything.

## Pooling is not enough

Take these three sentences:

1. How do I reset my password?
2. I forgot my login details, what now?
3. How do I reset my watch?

Sentences 1 and 3 share almost all their words. Sentences 1 and 2 share the *intent*. A model must be trained to care about the second kind of similarity.

## Contrastive training

:::steps
### Collect pairs that belong together
A question and its answer, a title and its article, or two ways to say the same thing.
### Encode a batch
Compute one vector for every text.
### Pull together
Raise the similarity of each true pair.
### Push apart
Lower the similarity with all the *other* texts in the batch. They serve as free negative examples.
:::

For a query $q$ with its true match $d^+$, the loss is a familiar softmax, with a temperature $\tau$:

$$
\mathcal{L} = -\log \frac{e^{\cos(q, d^+)/\tau}}{\sum_{d} e^{\cos(q, d)/\tau}}
$$

Sentence-BERT (2019) made this approach popular. Comparing 10,000 sentences with each other took BERT about 65 hours, because it had to process every *pair*. With one vector per sentence it took about 5 seconds.

## Where they are used

- **Semantic search** and retrieval for chatbots: find passages that answer a question.
- **Clustering**: group thousands of support tickets by topic.
- **Duplicate detection** and **recommendations**.

:::tip Practical advice
- Use the *same* model for documents and queries. Vectors from different models cannot be compared.
- Some models expect a prefix such as `query:` or `passage:`. Read the model's page.
- Long documents are usually split into passages, since one vector cannot hold every detail.
:::

:::quiz
In contrastive training, where do most negative examples come from?
- [ ] People write them by hand
- [x] The other texts in the same batch
- [ ] A dictionary of opposites
> This is why these models like large batches: more texts, more negatives, at no extra labelling cost.
:::

## Read the originals

- Reimers & Gurevych (2019), [Sentence-BERT](https://arxiv.org/abs/1908.10084)
- Gao, Yao & Chen (2021), [SimCSE](https://arxiv.org/abs/2104.08821)
- Muennighoff and colleagues (2022), [MTEB: Massive Text Embedding Benchmark](https://arxiv.org/abs/2210.07316)
