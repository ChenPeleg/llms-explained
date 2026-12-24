The model shows you its train of thought. So now you know how it arrived at the answer. Or do you?

## The reasons may be invented

The text of the thoughts is *also* only text that was predicted. It can be useful for the answer without describing how the answer really came about. People do the same: we decide quickly, and find good reasons afterwards.

In 2023, Miles Turpin and colleagues built a simple trap. In all the examples in the prompt, the right answer happened to be (A). The models then often answered (A) as well, even when it was wrong. But in their reasoning, they practically *never* mentioned the pattern. Instead, they gave plausible reasons for the wrong answer.

## The hint test

You can test this by hiding a hint in the question and seeing whether the model admits to having used it:

:::widget HintTest

In 2025, Anthropic tested reasoning models in this way. Claude 3.7 Sonnet revealed a hint it had used in about 25% of cases, and DeepSeek-R1 in about 39%. That is better than with models without reasoning, but far from reliable.

## Useful nevertheless

- **For checking:** if there is an error in step 3, you can find it, whatever the reason for it.
- **For supervision:** with difficult tasks, a model *needs* its notes in order to solve them. Then they are harder to falsify. In experiments, plans to cheat were often written quite openly in the thoughts.
- **But do not punish it.** If you train a model not to write down "bad thoughts", it may go on doing the same thing and merely stop writing it down.

:::key A witness, not a recording
A train of thought is like a witness statement: valuable, often true, but not proof. If you want to know what really happens inside, you have to look at the [calculation itself](/transformer/residual-stream).
:::

:::quiz
A model gives flawless reasons for its answer. What is certain?
- [ ] The answer came about in exactly this way
- [ ] The answer is right
- [x] Only that these reasons can be checked
> Reasons can be examined for errors. Whether they were the real cause cannot be seen from the text.
:::

## Read the originals

- Turpin and colleagues (2023), [Language Models Don't Always Say What They Think](https://arxiv.org/abs/2305.04388)
- Chen and colleagues (2025), [Reasoning Models Don't Always Say What They Think](https://arxiv.org/abs/2505.05410)
- Baker and colleagues (2025), [Monitoring Reasoning Models for Misbehavior](https://arxiv.org/abs/2503.11926)
