To find documents about a topic, do we need to understand them? Not necessarily. Counting the right words goes surprisingly far, and it powered search for decades.

## Bag of words

Throw away the order and keep only how often each word appears. "The dog bit the man" becomes: the 2, dog 1, bit 1, man 1. The document is now a vector, with one position for each word in the vocabulary.

The loss is obvious: "the man bit the dog" gives exactly the same vector. For finding out a text's *topic*, it rarely matters.

## Not all words are equal

*The* appears everywhere and tells you nothing. *Photosynthesis* appears rarely and tells you a great deal. **TF-IDF** multiplies two numbers:

$$
\text{tf-idf}(w, d) = \underbrace{\text{count}(w, d)}_{\text{how often here}} \times \underbrace{\log \frac{N}{\text{docs containing } w}}_{\text{how rare elsewhere}}
$$

$N$ is the number of documents. A word found in all of them gets $\log 1 = 0$ and disappears.

:::widget TfidfExplorer

## Searching

Turn the query into a vector as well, and rank the documents by [cosine similarity](/embeddings/cosine-similarity) to it. That is a working search engine.

**BM25**, a refinement from the 1990s, adds two sensible corrections: the tenth occurrence of a word counts less than the first, and long documents get no unfair advantage. It is the default ranking in widely used search engines such as Elasticsearch, and many modern systems combine it with vector search.

## The limit

Search for *car* and you will not find a document that only says *automobile*. The two words are different positions in the vector, with nothing connecting them. [Embeddings](/embeddings) fix that. On the other hand, for exact terms such as product codes, names and error messages, plain word matching is often *better* than embeddings.

:::quiz
A word appears in every document of a collection. What is its TF-IDF?
- [x] Zero
- [ ] One
- [ ] As high as possible
> The logarithm of $N/N = 1$ is zero. A word that is everywhere cannot tell documents apart.
:::

## Read the originals

- Spärck Jones (1972), [A Statistical Interpretation of Term Specificity and Its Application in Retrieval](https://doi.org/10.1108/eb026526)
