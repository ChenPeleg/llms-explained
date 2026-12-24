People are good judges, but slow and expensive. So why not let a strong language model do the judging? That costs a fraction and works overnight.

## How it works

The judge receives the question, one or two answers and clear criteria, and gives a verdict with reasons. In the first large study (2023), GPT-4 agreed with people in over 80% of cases. That is about as often as people agree *with each other*.

## The prejudices of judges

Models as judges have weaknesses that can be measured:

- **Position:** the answer that comes first is often preferred, regardless of its content.
- **Length:** more text looks more thorough.
- **Family:** some models prefer answers from their own kind.
- **Flattery:** an answer that sounds confident convinces more than a cautious one.

Position is easy to deal with. Ask twice, the second time with the order swapped:

:::widget JudgeBias

## Making good judges

- **Concrete questions instead of "How good?".** For example: "Does the answer name all three side effects? Yes or no." Such lists of criteria are called *rubrics*.
- **Supply a model answer** if there is one.
- **Reasons first, verdict afterwards.** Then the reasoning can influence the verdict.
- **Check the judge.** Have people assess a hundred cases as well, and compare.

:::warning Closed circle
If the same model writes the training data, is trained with it and judges the result, its mistakes remain invisible. At some point, a person has to look.
:::

:::quiz
A judge says "the first is better" in both orders. What does that mean?
- [ ] The first answer is clearly better
- [x] It is probably only going by the position
- [ ] It should be asked a third time and then believed
> When the order is swapped, "the first" is the *other* answer. The two verdicts contradict each other, and it is best to count a draw.
:::

## Read the originals

- Zheng and colleagues (2023), [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685)
