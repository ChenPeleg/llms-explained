The sources are clean. Now for the recipe: how much web, how many books, how much code? The mixture decides what the model will be good at.

## Weights instead of quantities

One does not simply pour everything together. Every source gets a **weight**, and each training example is drawn from the sources according to these weights. A small, good source is then read several times, a large, mediocre one only in part.

:::widget MixtureDesigner

If a source is repeated too often, its value declines. Up to about [four repetitions](/scaling/running-out-of-data) are considered harmless.

## How do you find a good recipe?

- **Small models as guinea pigs.** Train many tiny models with different mixtures and compare them. The best recipe is then used for the large one.
- **Learning from the loss.** The method *DoReMi* watches a small model and gives more weight to those sources from which it can still learn the most.
- **Experience.** Many teams adopt a known mixture and change one thing at a time.

There is no best mixture for everything. More code helps with programming and costs a little literary elegance.

## The order also counts

Usually everything is mixed at random. But often the best is saved for last: towards the end of training, the share of high-quality text, mathematics and code is raised. What comes last leaves the strongest mark, because later learning no longer overwrites it.

If a finished model reads another large set of texts from *one* field, such as medicine or law, this is called **continued pre-training**. It is the way to teach a model a new field or language, before [fine-tuning](/finetuning).

:::quiz
A source has 10 billion tokens. Training uses 500 billion, and the source has a weight of 8%. How often is it read?
- [ ] 0.8 times
- [x] 4 times
- [ ] 50 times
> 8% of 500 billion is 40 billion tokens. That is four times the 10 billion available.
:::

## Read the originals

- Xie and colleagues (2023), [DoReMi](https://arxiv.org/abs/2305.10429)
- Gururangan and colleagues (2020), [Don't Stop Pretraining](https://arxiv.org/abs/2004.10964)
