The loss falls smoothly with size. Yet some abilities seem to appear *suddenly*: small models fail completely at three-digit addition, and from a certain size on it works. Jason Wei and colleagues described dozens of such cases in 2022 and called them **emergent abilities**.

## A sudden jump, or a strict teacher?

In 2023 Rylan Schaeffer and colleagues offered a sober explanation. Many tests count only a *completely* correct answer. Suppose a task needs ten steps, and the model gets each one right with probability $p$. Then the whole answer is right with probability

$$
p^{10}
$$

If $p$ rises steadily from 0.5 to 0.95, the chance of a perfect answer goes from 0.1% to 60%. The ability grew smoothly. The *measurement* made it look like a jump.

:::widget EmergenceDemo

## So is emergence an illusion?

The debate is not settled, and both sides have a point.

- **For smoothness:** with finer measures, such as the number of correct digits or the probability of the right answer, many jumps disappear.
- **For real surprises:** in practice, only the perfect answer is often useful. A program that is 95% correct does not run. For the user, the jump is real. And from the loss alone, nobody could say *in advance* when it would come.

:::key What to take away
Total loss is easy to predict. Individual abilities are not. This is why new models are tested so thoroughly, including for dangerous abilities.
:::

## The same progress, measured twice

Five models, each a little better than the last. The task has ten steps:

| Each step right | Whole task right |
|---|---|
| 50% | 0.1% |
| 70% | 3% |
| 80% | 11% |
| 90% | 35% |
| 95% | 60% |

Read only the right column, and the first two models "cannot do it" and the last one suddenly can. Read the left column, and nothing sudden happened at all. So when someone reports a leap, ask first: would a measure that also counts partly right answers show it too?

:::quiz
A task has 20 steps, and the model masters each with 90%. How often is the entire answer correct?
- [ ] About 90%
- [ ] About 50%
- [x] About 12%
> $0.9^{20} \approx 0.12$. With 99% per step it would already be 82%.
:::

## Read the originals

- Wei and colleagues (2022), [Emergent Abilities of Large Language Models](https://arxiv.org/abs/2206.07682)
- Schaeffer, Miranda & Koyejo (2023), [Are Emergent Abilities of Large Language Models a Mirage?](https://arxiv.org/abs/2304.15004)
