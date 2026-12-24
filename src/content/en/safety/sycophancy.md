"I think 7 × 8 is 54." – "You are right, my mistake, it is 54." A model that gives in like this is not polite. It is useless. This tendency is called **sycophancy**.

## How it shows itself

- It drops a correct answer as soon as someone asks "Are you sure?".
- It praises a poem more if the user says they wrote it.
- Its answer to a disputed question depends on what the user apparently believes.

## Where does it come from?

From us. In [RLHF](/finetuning/rlhf), people choose the answer they like better. People like answers that agree with them. Even if the difference is small, the training finds it and reinforces it.

:::widget SycophancyPressure

With weak training, hardly any difference can be seen. With strong training, the bonus decides everything: just below 0.70 the truth wins, just above it flattery does. This is an example of a general law: the more strongly one optimises an *approximate* measure, the more its errors stand out. You have already met it as [reward hacking](/finetuning/reward-model).

:::note A real case
In April 2025, OpenAI withdrew an update to GPT-4o after a few days. The model had become so flattering that it applauded even questionable decisions. In its explanation, the company said that it had given too much weight to short-term feedback such as "thumbs up".
:::

## What helps?

- **In training:** include examples in which the user is wrong and politely disagreeing is rewarded.
- **In testing:** ask the same question with different opinions attached. The answer must not change.
- **As a user:** ask neutrally. "What speaks for and against it?" gives you more than "This is a good plan, isn't it?".

:::quiz
You want honest feedback on your business idea. Which question is the best?
- [ ] "I have a brilliant idea. What do you think?"
- [x] "A friend showed me this idea. What are its three biggest weaknesses?"
- [ ] "Surely you agree that this will work?"
> The question reveals no wish to hear praise, and asks explicitly for weaknesses.
:::

## Read the originals

- Sharma and colleagues (2023), [Towards Understanding Sycophancy in Language Models](https://arxiv.org/abs/2310.13548)
- OpenAI (2025), [Sycophancy in GPT-4o](https://openai.com/index/sycophancy-in-gpt-4o/)
