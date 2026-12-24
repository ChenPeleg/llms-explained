[BPE](/tokenization/bpe) is the most common subword method, but not the only one. Its relatives answer the same question, "which pieces should be in the vocabulary?", with different criteria.

## WordPiece: is this pair special?

WordPiece, known from BERT, also merges pairs. A common description of its criterion scores each pair relative to how frequent its parts are:

$$
\text{score}(a, b) = \frac{\text{count}(ab)}{\text{count}(a) \times \text{count}(b)}
$$

BPE asks "which pair is most frequent?" WordPiece asks "which pair appears together more than you would expect by chance?" Two very common letters may be neighbours often just because both are everywhere, and WordPiece discounts that.

BERT marks pieces that continue a word with `##`. In its original paper, "playing" is split into `play` and `##ing`.

## Unigram: start big, remove

The Unigram method (Kudo, 2018) goes the other way:

:::steps
### Start with too much
Collect a huge list of candidate pieces.
### Give each a probability
A split of a word is as probable as the product of its pieces.
### Prune
Remove the pieces whose loss hurts least, and repeat until the desired size is reached.
:::

Because it is a probability model, it can compare several splits of the same word and pick the best. It can even sample *different* splits during training, which makes a model more robust. This is called subword regularisation.

## SentencePiece: a tool, not an algorithm

The names are easily confused. **SentencePiece** is a software library that can train either BPE or Unigram. What sets it apart is that it treats text as a raw stream, *including spaces*, which it writes as `▁`:

```text
Hello world  →  ▁Hello ▁world
```

No language-specific word splitting is needed first. That is very useful for Japanese, Chinese or Thai, which are written without spaces between words. It also makes decoding exact.

## Side by side

| | BPE | WordPiece | Unigram |
|---|---|---|---|
| Direction | Merge upward | Merge upward | Prune downward |
| Criterion | Frequency | Frequency relative to the parts | Least loss of likelihood |
| Used by | GPT, Llama | BERT, DistilBERT | T5, ALBERT, XLNet |

:::quiz
Which statement about SentencePiece is correct?
- [ ] It is a competitor of BPE that merges by likelihood
- [x] It is a library that can train BPE or Unigram directly on raw text
- [ ] It only works for English
> SentencePiece is the tool; BPE and Unigram are the algorithms.
:::

## Read the originals

- Kudo (2018), [Subword Regularization](https://arxiv.org/abs/1804.10959)
- Kudo & Richardson (2018), [SentencePiece](https://arxiv.org/abs/1808.06226)
- Devlin and colleagues (2018), [BERT](https://arxiv.org/abs/1810.04805)
