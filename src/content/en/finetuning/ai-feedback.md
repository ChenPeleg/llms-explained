Human judgements are slow, expensive, and for harmful content also distressing for those who have to read it. Can a model take over the judging? This is called **RLAIF**, *Reinforcement Learning from AI Feedback*.

## Constitutional AI

In 2022 Anthropic introduced a method in which people write *principles* instead of thousands of labels. Such a principle might say: choose the answer that is less harmful, but not evasive.

:::steps
### Draft
The model answers a difficult prompt, perhaps badly.
### Critique
It is asked to compare its own answer with a principle and name what is wrong.
### Revise
It writes an improved version. These versions are used for [SFT](/finetuning/sft).
### Compare
In a second phase, a model judges pairs of answers according to the principles. These preferences train the [reward model](/finetuning/reward-model).
:::

The advantage lies not only in the cost. The rules are written down in plain language. They can be read, discussed and changed.

## Models as judges

Outside of training, too, models are now often used as judges, for example to compare two versions of a product. They agree with people surprisingly often, but have known weaknesses:

- **Position:** some favour the answer that comes first. Remedy: ask twice, in both orders.
- **Length:** longer answers seem better.
- **Kinship:** models tend to prefer text in their own style.
- **Knowledge:** what the judge cannot solve itself, it can hardly grade.

## Rules that a program can check

Where a result can be *verified*, neither humans nor AI are needed as judges. A program passes its tests or it does not; the result of a calculation is right or wrong. Such exact rewards have driven the progress of recent [models that think longer](/scaling/test-time).

:::quiz
A model compares two answers and always prefers the first. How do you notice this?
- [ ] By asking for a longer explanation
- [x] By swapping the order and asking again
- [ ] By raising the temperature
> A fair judge chooses the same answer in both orders.
:::

## Read the originals

- Bai and colleagues (2022), [Constitutional AI: Harmlessness from AI Feedback](https://arxiv.org/abs/2212.08073)
- Lee and colleagues (2023), [RLAIF](https://arxiv.org/abs/2309.00267)
- Zheng and colleagues (2023), [Judging LLM-as-a-Judge](https://arxiv.org/abs/2306.05685)
