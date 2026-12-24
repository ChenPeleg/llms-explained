In 2022, Jason Wei and colleagues at Google tried something simple. In the examples in the prompt, they did not show just the answer, but also the way to it. The model imitated this and solved clearly more problems.

## With and without a path

A **chain of thought** is a sequence of intermediate steps in ordinary language:

:::widget ChainOfThought

The same year came an even greater surprise. Not even examples are necessary. The sentence "Let's think step by step" is enough. In one set of arithmetic problems, the success rate rose from 18% to 79%.

## When does it help?

- **A lot:** calculation, logic, puzzles, planning, everything with several dependent steps.
- **Hardly:** recognising a feeling in a text, or looking up a single fact. There is nothing there to divide into steps.
- **Only with large models:** in the original experiments, small models wrote fluent but illogical chains, and sometimes even got worse.

## Several chains, one vote

If you let the model answer several times with a [temperature](/inference/temperature) above 0, it finds different paths. Wrong paths lead to all sorts of results, right ones to the same. So one takes the most frequent answer. This is **self-consistency**, and you can try it out in the page on [compute when answering](/scaling/test-time).

## Today

:::tip Writing prompts for reasoning models
Reasoning models think by themselves, and "think step by step" no longer brings them much. It is more useful to state the goal, the conditions and how the answer will be checked, and to leave the path to the model.
:::

:::quiz
For which task does a chain of thought help most?
- [ ] "What is the capital of France?"
- [ ] "Is this review positive or negative?"
- [x] "Three workers need 6 hours. How long do four need, if one starts an hour later?"
> Here, each step builds on the previous one. The other two need only knowledge or an impression.
:::

## Read the originals

- Wei and colleagues (2022), [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903)
- Kojima and colleagues (2022), [Large Language Models are Zero-Shot Reasoners](https://arxiv.org/abs/2205.11916)
- Wang and colleagues (2022), [Self-Consistency Improves Chain of Thought Reasoning](https://arxiv.org/abs/2203.11171)
