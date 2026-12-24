Read this sentence: "The cat did not cross the street because **it** was too tired." You know that *it* means the cat. Change *tired* to *wide*, and suddenly *it* means the street. To understand one word, you looked at others and decided which of them mattered.

**Attention** gives a neural network that ability. For every token, it computes how relevant each other token is, and mixes their information accordingly.

## See it

Each row below shows how one token spreads its attention. The numbers in a row are percentages of a fixed budget: they always add up to 100%. Switch on the causal mask to see what changes when a model may only look backwards, as GPT-style models do.

:::widget AttentionMap

## Three roles: query, key, value

Every token plays three roles at once, each represented by its own vector:

- **Query (Q):** what am I looking for?
- **Key (K):** what do I offer to those who are looking?
- **Value (V):** what information do I hand over if I am chosen?

It works like a library search. Your query is compared with the labels on all the books (keys), and you read the contents (values). The difference is that attention does not pick one book. It reads a *blend* of all of them, weighted by how well each label matches.

## The formula

The whole mechanism fits in one line:

$$
\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right) V
$$

It looks dense, but it is only four small steps: compare, scale, normalise, mix. The next pages take them one at a time.

## Your path through this chapter

- [Self-Attention](/attention/self-attention) explains where Q, K and V come from.
- [Attention by Hand](/attention/by-hand) computes a complete example with small numbers.
- [Why Divide by √d](/attention/scaling) shows what goes wrong without the scaling.
- [Causal Masking](/attention/causal-mask) stops a model from peeking at the answer.
- [Multi-Head Attention](/attention/multi-head) looks for several relationships at once.
- [What Heads Learn](/attention/what-heads-learn) looks inside trained models.
- [Cross-Attention](/attention/cross-attention) connects two different sequences.
- [KV-Cache](/attention/kv-cache) makes text generation fast.
- [Efficient Attention](/attention/efficient-attention) reduces the cost for long texts.

:::quiz
In the library analogy, what is the *key*?
- [ ] The contents of the book
- [x] The label that a search is compared with
- [ ] The question the reader asks
> Queries are matched against keys. What gets passed on afterwards is the value.
:::
