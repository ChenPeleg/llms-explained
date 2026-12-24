Nobody tells a head what to look for. So what do heads in trained models actually do? Researchers have looked, and found some clear patterns, along with a warning about reading too much into them.

## Patterns that were found

- **Previous-token heads** simply look one step back. They sound trivial, but other heads build on them.
- **Syntax heads.** In BERT, Clark and colleagues (2019) found heads that link objects to their verbs, or determiners to their nouns, far more often than chance.
- **Idle heads.** Many heads put most of their weight on a token that carries little meaning, such as the first token or a separator. It seems to be a way of saying "nothing for me here", since the weights must add up to 1.

## Induction heads: copying a pattern

One discovery stands out. Suppose the text so far is:

> … Mrs Dursley … Mrs

An **induction head** looks for an earlier occurrence of the current token (*Mrs*), checks what came right after it (*Dursley*), and raises the probability of that token now. The rule is: *if A was followed by B before, then after A expect B again*.

It takes two layers working together. A previous-token head in an early layer writes into each token "the one before me was A". The induction head in a later layer searches for exactly that note.

Researchers at Anthropic found that induction heads form suddenly, early in training, at about the same time the model gets better at using its context. They argue that these heads are an important part of [in-context learning](/history/transformer-era).

## Many heads can be removed

Voita and colleagues (2019) pruned heads from a translation model. Removing 38 of 48 encoder heads cost only 0.15 BLEU points, a very small loss of quality. A few specialised heads did most of the work.

## A warning about heatmaps

It is tempting to read attention weights as the model's *reasons*. Be careful:

- Attention shows where information *may* have flowed, not what was done with it afterwards.
- By later layers, each position already mixes information from many tokens, so "attending to *cat*" does not only mean the word *cat*.
- Jain and Wallace (2019) found cases in which quite different attention weights led to the same prediction. Others have disputed how general their conclusion is.

:::key In short
Heatmaps are good for forming a hypothesis. To confirm it, change something, such as switching a head off, and see whether the behaviour changes.
:::

:::quiz
The text so far is "red apple, green pear, red". What would an induction head predict next?
- [x] apple
- [ ] pear
- [ ] green
> It finds the earlier "red" and copies what followed it.
:::

## Read the originals

- Clark and colleagues (2019), [What Does BERT Look At?](https://arxiv.org/abs/1906.04341)
- Voita and colleagues (2019), [Analyzing Multi-Head Self-Attention](https://arxiv.org/abs/1905.09418)
- Olsson and colleagues (2022), [In-context Learning and Induction Heads](https://arxiv.org/abs/2209.11895)
- Jain & Wallace (2019), [Attention is not Explanation](https://arxiv.org/abs/1902.10186)
