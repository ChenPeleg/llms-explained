The same licence text is on millions of pages. A news agency's report appears in five hundred newspapers. If all copies stay in, the model reads the same text over and over, learns it by heart and wastes compute.

## Exact copies are easy

Calculate a fingerprint (a *hash*) for each text. Equal texts have equal fingerprints, and one copy is kept.

But one changed date is enough, and the fingerprint is completely different. We need to find texts that are *almost* the same.

## How similar are two texts?

Cut each text into overlapping pieces of, for example, three words, called *shingles*. Then compare the two sets:

$$
J(A, B) = \frac{|A \cap B|}{|A \cup B|}
$$

This is the **Jaccard similarity**: the number of shared pieces divided by the number of all pieces. 1 means identical, 0 means nothing in common.

:::widget NearDuplicates

## The problem with billions

Comparing every page with every other is impossible: with a billion pages, that would be $5 \times 10^{17}$ comparisons. **MinHash** is an elegant way out, invented by Andrei Broder in 1997 for a search engine.

:::steps
### Shuffle
Apply a random hash function to all pieces of a text, and keep only the *smallest* value.
### Repeat
Do this with, say, 128 different hash functions. Each text now has a short signature of 128 numbers.
### Compare
The probability that two texts agree at one position is exactly their Jaccard similarity. So the share of matching positions is a good estimate.
### Bucket
Sort texts into buckets by parts of the signature. Only texts in the same bucket are compared at all.
:::

## What it achieves

Katherine Lee and colleagues found a sentence of 61 words that occurred more than 60,000 times in a well-known dataset. After removing duplicates, their models reproduced training texts verbatim about *ten times less often*, without becoming worse.

Another benefit: test questions that have found their way into the training data are discovered in the same way.

:::quiz
Text A has the pieces {1, 2, 3, 4}, and text B has {3, 4, 5, 6}. What is their Jaccard similarity?
- [ ] 1/2
- [x] 1/3
- [ ] 1/4
> Two pieces are shared (3 and 4), and there are six in total: 2/6 = 1/3.
:::

## Read the originals

- Broder (1997), [On the resemblance and containment of documents](https://www.cs.princeton.edu/courses/archive/spring13/cos598C/broder97resemblance.pdf)
- Lee and colleagues (2021), [Deduplicating Training Data Makes Language Models Better](https://arxiv.org/abs/2107.06499)
