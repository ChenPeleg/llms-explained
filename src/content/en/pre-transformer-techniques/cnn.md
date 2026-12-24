Convolutional neural networks became famous for recognising images. They look for small local patterns, such as edges, and combine them into bigger ones. Text has local patterns too: "not good", "waste of time", "highly recommend".

## A filter that slides over words

A filter of width 3 looks at three neighbouring word vectors at a time. It computes one number: how strongly does this place match my pattern?

:::steps
### Slide
The same filter moves over the whole sentence and gives a score at every position.
### Keep the maximum
*Max pooling* keeps only the highest score. It answers "does the pattern appear *anywhere*?"
### Use many filters
A hundred filters of widths 3, 4 and 5 look for hundreds of different patterns.
### Decide
A simple classifier reads the list of maximum scores.
:::

In 2014 Yoon Kim showed that a network this small, on top of [Word2Vec](/embeddings/word2vec) vectors, matched or beat far more complicated systems for sentiment and question classification.

## An example by hand

Suppose a filter has learned to react to negated praise. For "The plot was not good at all" with width 2:

| Window | Score |
|---|---|
| The plot | 0.1 |
| plot was | 0.0 |
| was not | 0.4 |
| **not good** | **2.3** |
| good at | 0.5 |
| at all | 0.1 |

Max pooling returns 2.3, wherever in the sentence the phrase is.

## Strength and weakness

**Strength:** all positions are computed at the same time. CNNs are fast on GPUs, unlike [RNNs](/pre-transformer-techniques/rnn).

**Weakness:** each filter sees only a few words. To connect words 30 positions apart, one must stack many layers, or leave growing gaps in the filters, which is called *dilation*. In 2017, ConvS2S from Facebook did well in translation with a deep stack of this kind, a few weeks before the Transformer was published.

Attention can be seen as the next step: a "filter" as wide as the entire text, whose weights are computed anew for each input.

:::quiz
What does max pooling over positions throw away?
- [ ] The strength of the best match
- [x] Where in the sentence the pattern appeared
- [ ] Which filter produced the score
> Only the highest score remains. For topic or sentiment that is fine, for translation it would not be.
:::

## Read the originals

- Kim (2014), [Convolutional Neural Networks for Sentence Classification](https://arxiv.org/abs/1408.5882)
- Gehring and colleagues (2017), [Convolutional Sequence to Sequence Learning](https://arxiv.org/abs/1705.03122)
