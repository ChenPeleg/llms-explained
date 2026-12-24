An **encoder** reads a finished text and produces a rich representation of every token in it. It does not write anything. It understands.

## What makes it an encoder

The blocks are the ones you already know, with one difference: there is **no causal mask**. Every token sees the whole text, left *and* right.

Take "He sat on the **bank** and watched the river". When a left-to-right model reaches *bank*, it has not seen *river* yet. An encoder has.

## BERT and its relatives

BERT is the best-known encoder. It is trained by hiding some of the words and asking the model to fill them in, a method explained in [Masked Language Modelling](/training/masked-lm). After that it is adapted to a task by adding a small output layer:

| Task | What is read from the encoder |
|---|---|
| Sentiment, spam, topic | The vector of a special first token, `[CLS]` |
| Finding names and places | The vector of every token |
| Finding the answer in a passage | Every token's score as a start or an end |
| Semantic search | One vector for the whole text, often an average |

RoBERTa improved the training recipe, DistilBERT made it smaller, and DeBERTa changed how positions are handled.

## Are encoders still useful?

Yes, though you rarely hear about them. They are small, fast and cheap, and they do one job well. Many search engines, embedding services, moderation filters and rerankers rely on encoder models. For classifying millions of documents, a fine-tuned encoder is often a better choice than a large chat model.

What an encoder cannot do well is write. It was never trained to continue a text.

:::quiz
Why can an encoder interpret "bank" in "the bank of the river" better than a purely left-to-right model at that word?
- [ ] It has more parameters
- [x] It also sees the words that come after
- [ ] It has a larger vocabulary
> With no causal mask, "river" can influence the representation of "bank".
:::

## Read the originals

- Devlin and colleagues (2018), [BERT](https://arxiv.org/abs/1810.04805)
- Liu and colleagues (2019), [RoBERTa](https://arxiv.org/abs/1907.11692)
- He and colleagues (2020), [DeBERTa](https://arxiv.org/abs/2006.03654)
