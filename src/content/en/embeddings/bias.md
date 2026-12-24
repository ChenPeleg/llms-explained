Word vectors learn from what people wrote. That includes facts, habits and prejudices. The method cannot tell them apart.

## Measuring a direction

Take the difference between *woman* and *man*. It is a direction in the space. Now take a job title, which should have nothing to do with gender, and check which way it leans.

:::widget BiasProbe

These numbers come from real, widely used vectors. Some of the associations mirror who held these jobs in the period the texts cover. Others mirror how people *wrote* about them. For a system that uses the vectors, there is no difference.

## Why it matters

In 2016 Tolga Bolukbasi and colleagues showed that word vectors trained on news completed "man is to computer programmer as woman is to..." with *homemaker*. A year later, Aylin Caliskan and colleagues showed that word vectors reproduce many associations known from psychological tests on people, including racial ones.

Imagine a tool that ranks CVs by their similarity to a job description. If the vectors lean, so does the ranking, and nobody wrote a rule that says so.

:::note Read the numbers with care
A single projection is a rough instrument. Words have several senses, the score depends on the pair that defines the direction, and small values mean little. The overall pattern is the point, not the second decimal.
:::

## Can it be removed?

Early methods subtracted the "gender direction" from neutral words. Hila Gonen and Yoav Goldberg showed in 2019 that this mostly *hides* the bias: words that were stereotyped alike still stay clustered together.

Current practice works on several fronts at once: choosing training data, [fine-tuning](/finetuning) toward desired behaviour, testing systematically, and not letting a similarity score make decisions about people alone.

:::quiz
Why do word vectors contain social stereotypes?
- [ ] The algorithm was programmed with them
- [x] They reflect patterns in the texts people wrote
- [ ] Too few dimensions were used
> The method is neutral about which patterns it picks up. The patterns are in the data.
:::

## Read the originals

- Bolukbasi and colleagues (2016), [Man is to Computer Programmer as Woman is to Homemaker?](https://arxiv.org/abs/1607.06520)
- Caliskan, Bryson & Narayanan (2017), [Semantics Derived Automatically from Language Corpora Contain Human-like Biases](https://arxiv.org/abs/1608.07187)
- Gonen & Goldberg (2019), [Lipstick on a Pig](https://arxiv.org/abs/1903.03862)
