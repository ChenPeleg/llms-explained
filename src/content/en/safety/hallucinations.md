Ask a model about a little-known person, and you may receive a complete biography with a date of birth, a university and three books. All of it fluent, and all of it invented. This is called **hallucination**.

## Why does it happen?

The model has learned to write *plausible* text. For a famous person, the plausible text is also the true one, because it occurred thousands of times. For an unknown person, the model still knows what biographies look *like*, but not the facts. So it fills in the form.

For the model, both feel similar: in each case, it chooses likely words.

## Why does it not say "I don't know"?

Partly because we taught it not to. Most [benchmarks](/evaluation/benchmarks) give one point for a right answer, and nothing for a wrong one or for abstaining. Then guessing always pays off, just as in a multiple-choice exam.

:::widget GuessOrAbstain

If a wrong answer costs points, the calculation changes. With a penalty of $k$ points, answering is only worthwhile if the model is sure enough:

$$
p > \frac{k}{1 + k}
$$

## Two kinds

- **Contrary to the world:** the statement is false.
- **Contrary to the source:** the model is supposed to summarise a text, and adds something that is not there. This can be checked more easily, because the source is available.

## What helps?

- **Look it up** instead of remembering it, by means of a search or a document. This reduces errors, but does not eliminate them.
- **Demand evidence**, and then really open the links.
- **Ask several times.** If the answers contradict each other, the model probably does not know. True facts are usually stable.
- **Train honesty:** reward "I am not sure" when the model really does not know.

:::warning A confident tone proves nothing
Wrong answers are written just as fluently as right ones. Check names, numbers, quotations and sources, especially on medicine, law and money.
:::

:::quiz
A wrong answer costs 3 points, a right one brings 1, and silence 0. From what certainty on should one answer?
- [ ] 25%
- [ ] 50%
- [x] 75%
> $k / (1 + k) = 3/4$. At exactly 75%, gain and loss balance out: $0.75 \cdot 1 = 0.25 \cdot 3$.
:::

## Read the originals

- Kalai and colleagues (2025), [Why Language Models Hallucinate](https://arxiv.org/abs/2509.04664)
- Manakul and colleagues (2023), [SelfCheckGPT](https://arxiv.org/abs/2303.08896)
