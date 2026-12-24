In an open-book exam, you do not have to remember everything. You only have to find the right page. **Retrieval-augmented generation**, or RAG for short, gives a language model the open book.

## Four steps

:::steps
### Split
Cut your documents into sections of a few hundred words. See [splitting](/agents/chunking).
### Index
Calculate an [embedding](/embeddings/sentence-embeddings) for each section, a vector for its meaning, and store them all.
### Search
Calculate the embedding of the question as well, and find the sections with the most similar vectors.
### Answer
Put the best sections in front of the question and let the model answer: "Use only the following text."
:::

Try it with a small handbook:

:::widget RagDemo

## Why not simply fine-tune?

| | Retrieval | [Fine-tuning](/finetuning/when-to-fine-tune) |
|---|---|---|
| New facts | Add a document, finished | Train again |
| Sources | Can be cited | Not traceable |
| Access rights | Everyone gets only their documents | Everything is mixed in the weights |
| Style and form | Hardly changes | Its great strength |

As a rule of thumb: retrieval for *knowledge*, fine-tuning for *behaviour*.

## What can go wrong

- **Not found.** The right section is not among the results. This is the most common cause of bad answers, and no model can make up for it.
- **Found, but ignored.** The model prefers to rely on its memory.
- **Contradictions.** An old and a new version of the same rule are both in the collection.
- **Malicious text.** Whoever can place documents in the collection can also hide [instructions](/safety/prompt-injection) in them.

:::tip Test in two parts
First measure whether the right section was found at all. Only then measure whether the answer is good. Otherwise, you repair the wrong place.
:::

:::quiz
A RAG system answers wrongly. The right section is not among the sections found. What do you improve?
- [ ] The language model
- [x] The search
- [ ] The temperature
> The model never got to see the right answer. A better model would only guess more elegantly.
:::

## Read the originals

- Lewis and colleagues (2020), [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401)
