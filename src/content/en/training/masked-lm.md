Another way to learn from raw text is the exercise you know from school: fill in the blank. **Masked language modelling** hides some words and asks for them. The model may look at both sides, which makes it a good way to train [encoders](/transformer/encoder) such as BERT.

## BERT's recipe

BERT picks 15% of the tokens at random as targets. Then something subtle happens to them:

- 80% are replaced by a special `[MASK]` token;
- 10% are replaced by a random token;
- 10% stay as they are.

:::widget MaskingDemo

Why not simply mask them all? In real use there are no `[MASK]` tokens. Thanks to the random and unchanged ones, the model cannot assume that every visible word is correct, and must build a useful representation of *all* words.

The loss is computed only at the chosen positions. The others give no direct feedback.

## Compared with next-token prediction

| | Next token | Masked |
|---|---|---|
| Sees | Only the left side | Both sides |
| Targets per text | Every token | About 15% |
| Good for | Writing | Understanding: classification, search |
| Can write long text | Yes | Not naturally |

## Span corruption: something in between

T5 hides whole *spans* and lets a decoder write what is missing:

```text
Input:   Thank you <X> me to your party <Y> week.
Target:  <X> for inviting <Y> last <Z>
```

It fits [encoder–decoder](/transformer/variants) models, and it turns everything into one format: text in, text out.

:::quiz
Why is 10% of BERT's targets left unchanged?
- [ ] To save computation
- [x] So that the model also learns good representations for words that are visible and correct
- [ ] Because of a bug that was never fixed
> Without these cases, the model would learn that a target is never the word it sees.
:::

## Read the originals

- Devlin and colleagues (2018), [BERT](https://arxiv.org/abs/1810.04805)
- Raffel and colleagues (2019), [T5](https://arxiv.org/abs/1910.10683)
