It would be so nice: one neuron for "dog", one for "sad", one for "French". But if you look at real neurons, you find ones that respond to cat faces *and* car fronts, or to quotations *and* Korean text. Why this muddle?

## Too many ideas, too few neurons

The world has far more concepts than a model has neurons. The trick: a concept does not get its own neuron, but its own *direction*. In a plane there is room for only two directions at right angles. If they may overlap a little, there is room for many more.

This is called **superposition**. The price is interference: whoever reads one direction also gets a little of the others.

:::widget SuperpositionLab

## Why it works all the same

Most concepts are *rare*. In a sentence about cooking, neither the Eiffel Tower nor prime numbers appear. As long as only a few directions are active at the same time, there is little interference, and the model can ignore it.

In 2022, researchers at Anthropic showed this in tiny networks. If all the features were frequently active, the network kept only the most important ones. If they were rare, it packed in more of them than it had dimensions, in regular patterns such as triangles and pentagons.

In high-dimensional spaces there is even more room. There, almost any two random directions are [nearly at right angles](/embeddings/cosine-similarity).

## The consequence

A single neuron is then part of many directions. That is why it seems to respond to unrelated things. The neuron is simply the wrong place to look. The right question is: which [directions](/interpretability/features) does the model use?

:::quiz
When does superposition work well?
- [x] When only a few of the concepts are active at the same time
- [ ] When all the concepts are always active
- [ ] When there are fewer concepts than neurons
> Few active directions mean little interference. With fewer concepts than neurons, it would not be needed at all.
:::

## Read the originals

- Elhage and colleagues (2022), [Toy Models of Superposition](https://arxiv.org/abs/2209.10652)
