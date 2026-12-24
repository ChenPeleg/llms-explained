"It may be returned within 14 days." A good sentence, but what is "it"? If the section was cut in the wrong place, the answer is in it and yet useless.

## How big should a section be?

- **Too small:** the context is missing. "It" refers to nothing.
- **Too large:** many topics are mixed in one vector, which then resembles nothing properly. Also, a lot of irrelevant text goes to the model.

A few hundred tokens is a common starting point. An **overlap** ensures that a sentence at the border appears whole in at least one section:

:::widget ChunkingDemo

Better than counting is cutting where the text itself makes a break: at headings and paragraphs. And it often helps to put a line in front of each section saying where it comes from: "Handbook, chapter Returns, headphones:".

## Words or meaning?

Search by embeddings finds the *meaning*. "Money back" also finds "refund". But with product numbers, names and rare technical terms, it is often weaker than the old word search with [TF-IDF](/pre-transformer-techniques/tf-idf) or its successor *BM25*.

So one uses both. In **hybrid search**, two lists of results are merged. A simple and robust way is to add up the reciprocal ranks:

$$
\text{score}(d) = \sum_{\text{lists}} \frac{1}{60 + \text{rank}(d)}
$$

## Reading again more carefully

The fast search compares vectors that were calculated *separately*. A **reranker** reads the question and one section *together* and judges how well they match. That is far more accurate, but slow. So let the fast search fetch 50 candidates, and the reranker pick the best 5.

:::quiz
Users search for "error E-4471", and the right page is not found. What helps the most?
- [ ] Larger embeddings
- [x] Adding a word search
- [ ] Longer sections
> For an embedding, E-4471 and E-4417 are almost the same. A word search compares the characters exactly.
:::

## Read the originals

- Robertson & Zaragoza (2009), [The Probabilistic Relevance Framework: BM25 and Beyond](https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf)
- Cormack, Clarke & Büttcher (2009), [Reciprocal Rank Fusion](https://dl.acm.org/doi/10.1145/1571941.1572114)
