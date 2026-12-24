"Dog bites man" and "Man bites dog" contain the same words. To [attention](/attention), which only compares vectors, they would be the same *set* of words. Without help, a Transformer has no idea what came first. Position has to be put into the vectors.

## The first idea: just number them

Why not add the position, 1, 2, 3 and so on? Because the numbers grow without limit, and by position 5,000 they would drown the meaning of the word. We need something bounded, unique for every position, and similar for nearby ones.

## Sine waves

The original Transformer adds to each token a vector made of waves with different speeds:

$$
PE_{(pos, 2i)} = \sin\!\left(\frac{pos}{10000^{2i/d}}\right) \qquad PE_{(pos, 2i+1)} = \cos\!\left(\frac{pos}{10000^{2i/d}}\right)
$$

Think of a clock. The second hand moves fast, the hour hand slowly, and together they identify a moment. Here the first dimensions change quickly from one position to the next, and the last ones hardly at all.

:::widget PositionWaves

Each row is the "fingerprint" of a position. The similarity between two fingerprints depends only on the *distance* between the positions, not on where they are.

## A learned table

BERT and GPT-2 took a simpler way: a second [embedding table](/embeddings/embedding-table), with one learned row for each position. It works well, but the table ends. GPT-2 has 1,024 rows, so position 1,025 does not exist.

## Relative positions

What usually matters is not "this is token 517" but "this is three tokens before me". Later methods put the *distance* directly into attention:

| Method | How | Used by |
|---|---|---|
| Relative bias | Adds a learned number to the score, depending on the distance | T5 |
| ALiBi | Subtracts a penalty that grows with distance | BLOOM, MPT |
| [RoPE](/embeddings/rope) | Rotates queries and keys according to position | Llama, Mistral, Qwen and most others |

:::quiz
What would happen to a bidirectional Transformer with no positional information at all?
- [ ] It would refuse to run
- [x] Shuffling the input words would simply shuffle the outputs the same way
- [ ] It would read from right to left
> Attention and feed-forward layers treat all positions identically, so word order would carry no information.
:::

## Read the originals

- Vaswani and colleagues (2017), [Attention Is All You Need](https://arxiv.org/abs/1706.03762), section 3.5
- Press, Smith & Lewis (2021), [Train Short, Test Long (ALiBi)](https://arxiv.org/abs/2108.12409)
