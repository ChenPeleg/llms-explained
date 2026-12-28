If the concepts in a model are [directions that overlap](/interpretability/superposition), can we untangle them again? It is like hearing a chord and wanting to know which keys were pressed. There is a method for this, and it has led to one of the strangest chatbots of all time.

## The dictionary

A **sparse autoencoder** is a small additional network. It learns to take apart the inner vectors of a model and put them together again, with two requirements:

$$
\mathcal{L} = \underbrace{\lVert x - \hat{x} \rVert^2}_{\text{faithful}} + \lambda \underbrace{\sum_i |f_i|}_{\text{sparse}}
$$

- **Faithful:** the vector put together again, $\hat{x}$, should resemble the original $x$.
- **Sparse:** only a few of the many entries $f_i$ may be active.

Its middle layer is much *wider* than the vector itself. In this way, each entry can stand for a single concept, a **feature**.

:::widget FeatureDictionary

## From a toy to a real model

In 2023, Anthropic took apart a layer with only 512 neurons and found over 4,000 features in it, for example for DNA sequences, legal language or Hebrew script. In 2024 came a large model, Claude 3 Sonnet, with up to 34 million features. Among them were famous people, errors in program code, and flattery.

One stood for the Golden Gate Bridge. It responded to its name in many languages and also to photos of it. When the researchers turned it up strongly, the model claimed *to be* the bridge.

## What remains open

- **Incomplete:** many concepts are missing, and reconstructing the vectors always loses something.
- **Wasteful:** in the largest dictionary for Claude 3 Sonnet, about 65% of the entries were practically never active.
- **A question of names:** the label for a feature is given by people or by another language model, based on examples. It may be wrong.

:::quiz
Why should only a few entries be active at the same time?
- [ ] To save electricity
- [x] Because then each entry is more likely to stand for a single concept
- [ ] Because the model has only a few neurons
> Without this requirement, the dictionary could mix the vectors just as wildly as the neurons do.
:::

## Read the originals

- Cunningham and colleagues (2023), [Sparse Autoencoders Find Highly Interpretable Features in Language Models](https://arxiv.org/abs/2309.08600)
- Bricken and colleagues (2023), [Towards Monosemanticity](https://transformer-circuits.pub/2023/monosemantic-features/index.html)
- Templeton and colleagues (2024), [Scaling Monosemanticity](https://arxiv.org/abs/2605.29358)
