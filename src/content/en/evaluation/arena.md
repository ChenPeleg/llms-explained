Which of two answers is better? People can often judge this much more easily than giving a mark from 1 to 10. A whole ranking can be calculated from such duels.

## Blind duels

In the *Chatbot Arena*, anyone may ask a question. Two models answer, without their names being shown. The user picks the better answer, and only then are the names revealed. Millions of votes have been collected in this way.

## From duels to a ranking

The method comes from chess. Each model has a number, its **rating**. The difference predicts how likely a victory is:

$$
P(A \text{ beats } B) = \frac{1}{1 + 10^{(R_B - R_A)/400}}
$$

With the same rating, it is 50%. With a lead of 100 points it is 64%, with 400 points about 91%. After each duel, the winner gains points and the loser gives them up, and more so the more surprising the result was.

:::widget EloArena

You may recognise the formula. It is the same as in the [reward model](/finetuning/reward-model), where preferences between answers are turned into a number.

## What votes really measure

:::warning Beautiful is not the same as correct
People prefer longer answers, neat lists and a friendly tone. And who checks whether every fact is correct? In 2023 a study was called, fittingly, "Style over Substance".
:::

- **The questions of the crowd** decide. If many ask for jokes and few about medicine, joking counts more.
- **Corrections:** some rankings subtract the influence of length and formatting statistically.
- **Loopholes:** whoever tries out many variants privately and publishes only the best one gets a better place than they deserve.

:::quiz
Model A has 1,200 points and B has 1,000. What does this say?
- [ ] A wins every duel
- [x] A is expected to win about three out of four duels
- [ ] A is 20% better
> $1 / (1 + 10^{-200/400}) \approx 0.76$. Only the *difference* has meaning, not the ratio.
:::

## Read the originals

- Chiang and colleagues (2024), [Chatbot Arena](https://arxiv.org/abs/2403.04132)
- Wu & Aji (2023), [Style Over Substance](https://arxiv.org/abs/2307.03025)
- Singh and colleagues (2025), [The Leaderboard Illusion](https://arxiv.org/abs/2504.20879)
