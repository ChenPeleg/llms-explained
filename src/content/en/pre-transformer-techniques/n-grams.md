The simplest language model just counts. How often does *coffee* follow *cup of*? An **n-gram** is a run of $n$ words, and an n-gram model predicts the next word from the $n - 1$ words before it:

$$
P(w_n \mid w_1 \dots w_{n-1}) \approx \frac{\text{count}(w_1 \dots w_n)}{\text{count}(w_1 \dots w_{n-1})}
$$

## Train one now

The model below is trained in your browser, on a tiny story of about a hundred words. Generate text and change $n$.

:::widget NGramWriter

You should notice a pattern:

- With $n = 1$ there is no context, only word soup.
- With $n = 2$ neighbouring words fit, but the text wanders.
- With $n = 4$ it reads well, because it mostly *copies* the story.

That is the dilemma of n-grams. A longer context gives better text, but there is less data for each context, until the model has seen nearly every context only once.

## The curse of sparsity

With a vocabulary of 50,000 words there are 2.5 billion possible pairs and 125 trillion possible triples. No corpus covers them. A perfectly good sentence with one unseen triple would get probability zero.

Practical systems *smoothed* the counts:

- **Add-one**: pretend every sequence was seen once more than it was. Simple and crude.
- **Backoff**: if the triple is unknown, use the pair. If that is unknown too, use the single word.
- **Kneser-Ney**: ask in how many *different* contexts a word appears. Long the best method.

## What was missing

An n-gram model that saw "the cat sat on the sofa" learns nothing about "the dog sat on the couch". Words are separate symbols, and similarity does not exist. In addition, a word five positions back is invisible to it.

Neural language models solved the first problem with [embeddings](/embeddings) and, in the end, the second one with [attention](/attention).

:::quiz
Why does an n-gram model with a large $n$ tend to repeat its training text?
- [ ] It has a repetition penalty that is too low
- [x] Most long contexts appeared only once, so there is only one possible continuation
- [ ] Its vocabulary becomes smaller
> With a single example of a context, the "prediction" is simply what came next in that example.
:::
