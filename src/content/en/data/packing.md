A GPU wants neat rectangles: for example 8 rows of exactly 2,048 tokens each. But texts have all kinds of lengths. How do they fit?

## Two ways

**Padding.** One text per row, and the rest is filled up with an empty token. Simple, but wasteful: the GPU calculates with nothing.

**Packing.** Place several texts one after another in a row, separated by an end token. Texts that are too long continue in the next row. Almost nothing is wasted.

:::widget PackingDemo

For pre-training, packing is standard. All texts are joined into one endless stream, and this is cut every 2,048 tokens.

## A small catch

In a packed row, the second text can see the first through [attention](/attention/causal-mask), even though they have nothing to do with each other. Two solutions:

- **Ignore it.** The model quickly learns that nothing before the end token matters.
- **Separate them.** An additional mask forbids looking beyond the end token, and position counting starts again for each text. This is cleaner, and is worthwhile especially for many short texts.

## Shuffle well

If a thousand recipes came in a row, the model would adjust to cooking and then forget it again. So the texts are shuffled before training. With trillions of tokens, that no longer fits in memory: the data is split into thousands of files, the order of the files is shuffled, and then the content within a window.

:::tip Reproducible
A fixed random seed and a saved position in the data stream make it possible to continue after a crash exactly where training stopped, without skipping anything or reading it twice.
:::

:::quiz
Three texts have 500, 700 and 800 tokens. The rows are 2,048 tokens long. How much is wasted with padding, one text per row?
- [ ] About 2%
- [ ] About 33%
- [x] About 67%
> 2,000 useful tokens in $3 \cdot 2048 = 6144$ places are 33%. Packed, all three fit in *one* row, with a waste of 2%.
:::

## Read the originals

- Krell and colleagues (2021), [Efficient Sequence Packing without Cross-contamination](https://arxiv.org/abs/2107.02027)
