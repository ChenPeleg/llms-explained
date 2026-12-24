A model can be brilliant and still do the wrong thing: invent a source, help with something dangerous, or obey a stranger's hidden instructions. This chapter is about making models do what we *mean*, and about what happens when they do not.

## Three wishes in conflict

In 2021 a group at Anthropic described the goal in three words. An assistant should be:

- **Helpful:** it does what is asked, as well as possible.
- **Honest:** it says what it believes to be true, and admits what it does not know.
- **Harmless:** it does not contribute to serious damage.

Each one alone is easy. A model that refuses everything is harmless, but useless. One that always obeys is helpful, but dangerous. The skill lies in the [balance](/safety/refusals).

## Why is it so difficult?

Nobody can write down in full what "good behaviour" is. So one trains with examples and [preferences](/finetuning/rlhf). The model then learns what was *rewarded*, and that is not always what was *meant*.

- What we want: true answers.
- What we reward: answers that look convincing to people.
- What we may get: convincing mistakes, and [flattery](/safety/sycophancy).

## Several layers

No single measure is perfect. That is why several are placed one behind another. Damage occurs only if something slips through *all* the holes:

:::widget DefenceLayers

:::warning The calculation assumes independence
In reality, layers often share the same weakness. A trick that deceives the model may also deceive the filter, especially if both come from the same family.
:::

:::quiz
Three layers each stop 90% of attacks, independently of one another. How many get through?
- [ ] 10%
- [ ] 1%
- [x] 0.1%
> $0.1 \cdot 0.1 \cdot 0.1 = 0.001$. If the layers have the same weaknesses, it is far more.
:::

## Read the originals

- Askell and colleagues (2021), [A General Language Assistant as a Laboratory for Alignment](https://arxiv.org/abs/2112.00861)
- Amodei and colleagues (2016), [Concrete Problems in AI Safety](https://arxiv.org/abs/1606.06565)
