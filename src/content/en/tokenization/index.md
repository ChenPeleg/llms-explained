A language model never sees letters or words. It sees a list of integers. **Tokenization** is the step that turns text into those integers, and it explains a surprising number of things about how models behave, what they cost, and where they stumble.

## Try a real tokenizer

This is not a simulation. It runs the actual vocabularies used by GPT models, in your browser. Type anything: another language, code, emoji, a long invented word.

:::widget TokenizerLab

A few things worth noticing:

- Common words are a single token. Rare or invented words break into pieces.
- The space usually belongs to the token *after* it, so `hello` and ` hello` are different tokens.
- Capital letters matter. `Hello` and `HELLO` are split differently.
- Hebrew, Arabic or Japanese often need more tokens than English for the same meaning, especially with older vocabularies.

## Three steps

:::steps
### Split
"Hello, world!" is cut into pieces from a fixed list: `Hello`, `,`, ` world`, `!`.
### Look up
Each piece has a number in the vocabulary. In GPT-4's vocabulary these are 9906, 11, 1917 and 0.
### Embed
The model replaces every number with a vector, as described in the [Embeddings](/embeddings) chapter. From here on, the text is only numbers.
:::

When the model writes, the steps run in reverse: it picks a number, and the tokenizer turns it back into text.

## Why not just use words? Or letters?

| Unit | Advantage | Problem |
|---|---|---|
| Whole words | Short sequences | Endless vocabulary; a new word or a typo is simply unknown |
| Characters | Tiny vocabulary, nothing is unknown | Very long sequences, and each unit carries little meaning |
| **Subwords** | Frequent words stay whole, rare ones are assembled from parts | Splits can look arbitrary |

Almost every modern model chooses subwords. Since the cost of [attention](/attention) grows with the square of the length, shorter sequences matter a great deal.

:::key Worth remembering
The tokenizer is built *once*, before training, and then frozen. The model learns to live with its choices.
:::

:::quiz
Why don't modern models use whole words as tokens?
- [ ] Words take more memory than letters
- [x] The vocabulary would be endless, and any new word would be unknown
- [ ] Attention only works on characters
> Names, typos, compound words and new terms appear all the time. Subwords can always assemble them.
:::
