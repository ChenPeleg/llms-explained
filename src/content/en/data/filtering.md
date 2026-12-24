Open any web page and look at its raw text: "Home | Login | Accept cookies | 50% OFF | Related articles". The valuable text is hidden in the middle of it. Filtering brings it to light.

## Step one: simple rules

Surprisingly plain rules catch a lot. Try them on eight pages:

:::widget QualityFilter

Real pipelines use dozens of such rules: at least a certain number of words, not too many symbols, a normal average word length, sentences that end with punctuation, not too many repeated lines.

:::warning Every rule also hits the innocent
Poems have short lines. Source code has many symbols. Recipes contain lists. And a list of "bad words" can remove texts about medicine or by minorities. That is why you should always look at *what* a filter throws away.
:::

## Step two: a model as a judge

Rules cannot tell whether a text is *informative*. For this, one trains a small, fast classifier. Two approaches are common:

- **Similar to good sources.** GPT-3's team trained a classifier to distinguish Wikipedia, books and similar texts from ordinary web pages. Pages resembling the former were kept.
- **Rated by a language model.** For FineWeb-Edu, a large model rated the educational value of half a million pages from 0 to 5. A small classifier learned from these ratings and then sorted *billions* of pages.

## Step three: privacy and safety

Email addresses, telephone numbers and the like are masked where possible. Illegal and particularly harmful content is removed. How much "unpleasant" text should be left in is debated: a model that has never seen an insult cannot recognise one either.

:::quiz
A filter keeps only pages that resemble Wikipedia. What is the risk?
- [ ] There are too many pages left
- [x] Everyday language, stories and dialects get lost
- [ ] The model becomes too large
> The filter prefers one style. What sounds different disappears, even if it is good.
:::

## Read the originals

- Raffel and colleagues (2019), [Exploring the Limits of Transfer Learning](https://arxiv.org/abs/1910.10683): the C4 rules
- Penedo and colleagues (2024), [The FineWeb Datasets](https://arxiv.org/abs/2406.17557)
