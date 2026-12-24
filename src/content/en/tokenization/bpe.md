**Byte-pair encoding** (BPE) began in 1994 as a compression trick. In 2016 Rico Sennrich, Barry Haddow and Alexandra Birch used it to let translation models handle rare words. GPT, Llama and many others still use it. The whole algorithm fits in a sentence: *repeatedly glue together the pair that appears most often.*

## Training: finding the pieces

:::steps
### Start small
Split every word into single characters.
### Count
Count how often each pair of neighbours appears in the text.
### Merge
Take the most frequent pair and make it one new token, everywhere.
### Repeat
Continue until the vocabulary has the size you want: 50,000 or 200,000 entries, for example.
:::

Run it yourself. The first example is the one from the 2016 paper: *low* five times, *lower* twice, *newest* six times and *widest* three times.

:::widget BpeTrainer

Watch what happens. The algorithm knows nothing about English, yet it soon discovers `est`, a real suffix, and `low`, a real word. Now try the Hebrew text, where the shared root of a word family appears by itself.

## Encoding: using the pieces

Training produces an *ordered list of merges*. To encode new text, split it into characters and replay the merges in the same order:

```python
def encode(word, merges):          # merges: list of pairs, in training order
    pieces = list(word)
    for a, b in merges:
        i = 0
        while i < len(pieces) - 1:
            if pieces[i] == a and pieces[i + 1] == b:
                pieces[i:i + 2] = [a + b]
            else:
                i += 1
    return pieces
```

A word that never appeared in training, such as *lowest*, still gets sensible pieces: `low` + `est`.

## Two practical details

- **Text is cut first.** Before BPE runs, GPT-style tokenizers use a pattern to split text into chunks such as words, numbers and punctuation. Merges never cross chunk borders. GPT-4's pattern, for instance, splits long numbers into groups of up to three digits.
- **It is greedy.** BPE follows its merge list and does not search for the best possible split. Usually that is good enough.

:::quiz
After training on a text with many words ending in "ing", what would you expect?
- [ ] "ing" stays as three separate tokens
- [x] "ing" becomes a token of its own
- [ ] Every word ending in "ing" becomes unknown
> The pairs i+n and then in+g are very frequent, so they get merged early.
:::

## Read the originals

- Sennrich, Haddow & Birch (2016), [Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/abs/1508.07909)
