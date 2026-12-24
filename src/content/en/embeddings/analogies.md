The result that made word vectors famous is a piece of arithmetic:

$$
\text{king} - \text{man} + \text{woman} \approx \text{queen}
$$

Take the vector of *king*, subtract *man*, add *woman*, and look for the nearest word. It really works. Try it with real vectors:

:::widget AnalogyLab

## Why does it work?

Words that differ in the same way tend to differ by roughly the same vector. The step from *man* to *woman* resembles the step from *uncle* to *aunt* and from *actor* to *actress*. The step from *France* to *Paris* resembles the step from *Japan* to *Tokyo*.

So a *direction* in the space can stand for a relation: gender, "capital of", past tense, "larger than". The operation takes a relation from one pair and applies it to another word.

Later research found similar directions *inside* large language models, for concepts such as truthfulness or sentiment. This is a cornerstone of [interpretability](/attention/what-heads-learn) work.

## The small print

Turn off the switch "Leave out the three input words" in the demo. The winner for king − man + woman is no longer *queen*. It is **king** itself.

The standard recipe quietly removes the input words from the list of candidates. *Man* and *woman* are close to each other, so subtracting one and adding the other moves the vector only a little. The nearest word is often the one we started from.

:::warning What to take from this
- The regularities are real, and the famous examples are among the clearest.
- They are weaker than the slogan suggests, and many analogies fail.
- When you see an impressive result, ask how it was measured.
:::

:::quiz
You compute "bigger − big + small" and allow all words. What do real vectors give first?
- [ ] small
- [ ] smallest
- [x] larger
> In this data *larger* is slightly ahead of *smaller*. "Larger" and "smaller" appear in almost the same contexts, so their vectors are close. Opposites are neighbours.
:::

## Read the originals

- Mikolov, Yih & Zweig (2013), [Linguistic Regularities in Continuous Space Word Representations](https://aclanthology.org/N13-1090/)
- Nissim, van Noord & van der Goot (2020), [Fair Is Better than Sensational](https://arxiv.org/abs/1905.09866)
