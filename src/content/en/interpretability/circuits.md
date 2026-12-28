We have found parts and concepts. Now we want to know how they work together. A **circuit** is a small part of the network that carries out a particular task, like a gearwheel mechanism in a clock.

## Swapping instead of switching off

Switching a part off is crude, because the rest of the model has never seen a silent part. A finer tool is **activation patching**. You need two almost identical texts:

:::steps
### Run the first text
"The Eiffel Tower is in" leads to *Paris*. Save all the inner vectors.
### Run the second text
"The Colosseum is in" leads to *Rome*.
### Swap a single vector
Run the second text again, but at *one* place insert the vector from the first run. If the answer changes to *Paris*, then the decisive information was right there.
:::

:::widget PatchingGrid

The pattern in the demo is similar to what was found in real models in 2022: facts are looked up in the middle layers, at the *name*, and only then carried to the end of the sentence.

## Circuits that have been found

- **Copying:** [induction heads](/attention/what-heads-learn) continue patterns that have appeared before.
- **Who gets the drink?** "When Mary and John went to the store, John gave a drink to …". For this, 26 attention heads work together in GPT-2 small. Roughly speaking, some notice that John appears twice, others suppress him, and the last ones copy the name that is left: Mary.
- **Adding on a circle:** a small network that was to add with a clock, so that $10 + 5 = 3$, turned the numbers into angles. It added by rotating.
- **Rhyming ahead:** in 2025, Anthropic followed how Claude 3.5 Haiku writes a rhyming couplet. It had the word "rabbit" in mind *before* it began the line that ends with it. If this concept was suppressed, it steered towards a different rhyme.

:::warning Hard to scale
Such an investigation often takes months, for a single small skill. And it usually explains only part of the behaviour. Attempts are being made to automate the search.
:::

:::quiz
What does it mean if swapping one vector changes the answer from Rome to Paris?
- [x] At this place, information that decides the answer was passed on
- [ ] The model has forgotten Rome
- [ ] All the other places are superfluous
> The vector carried the difference between the two texts. Other places may nevertheless be necessary, for example to transport it.
:::

## Read the originals

- Meng and colleagues (2022), [Locating and Editing Factual Associations in GPT](https://arxiv.org/abs/2202.05262)
- Wang and colleagues (2022), [Interpretability in the Wild](https://arxiv.org/abs/2211.00593) (26 heads)
- Nanda and colleagues (2023), [Progress measures for grokking via mechanistic interpretability](https://arxiv.org/abs/2301.05217)
- Lindsey and colleagues (2025), [On the Biology of a Large Language Model](https://transformer-circuits.pub/2025/attribution-graphs/biology.html)
