Write the perfect farewell letter for a colleague! Difficult. But if you are shown two drafts, you know in seconds which one is better. **Learning from preferences** builds on this: judging is easier than writing.

## From comparisons to points

People see one prompt with two answers and choose the better one. But a comparison is not a number, and training needs a number. A **reward model** translates: it reads a prompt and an answer and returns a score.

The rule comes from chess and sports, where strength is also inferred from wins and losses. The larger the difference in scores, the more likely the win:

$$
P(A \text{ beats } B) = \frac{1}{1 + e^{-(r_A - r_B)}}
$$

Train the scores yourself:

:::widget PreferenceVoting

## How it is trained

The reward model is usually a language model itself, whose last layer returns a single number instead of token probabilities. For each comparison between a preferred answer $y_w$ and a rejected one $y_l$, the loss is

$$
L = -\log \sigma\big(r(y_w) - r(y_l)\big)
$$

It is small when the preferred answer is clearly ahead. After tens of thousands of comparisons, the model can also rate answers that no human has ever seen.

## Its weak points

- **People disagree.** In the InstructGPT study, annotators agreed with each other about 73% of the time. The model cannot be more unambiguous than its teachers.
- **People like odd things.** Long, confident and flattering answers are often judged better, even when they are not more correct. The reward model picks this up.
- **It is only a stand-in.** The score is not quality, but an *estimate* of it. What happens when one takes it too seriously is shown on [the next page](/finetuning/rlhf).

:::quiz
Two answers have the same reward. What does the formula predict?
- [ ] The longer one wins
- [x] Each wins half of the time
- [ ] No prediction is possible
> The difference is 0, and $1 / (1 + e^0) = 1/2$.
:::

## Read the originals

- Christiano and colleagues (2017), [Deep Reinforcement Learning from Human Preferences](https://arxiv.org/abs/1706.03741)
- Stiennon and colleagues (2020), [Learning to summarize from human feedback](https://arxiv.org/abs/2009.01325)
