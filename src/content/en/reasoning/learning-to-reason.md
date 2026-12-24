How do you teach a model to think? You could show it thousands of good trains of thought. But who writes them? The surprising answer: you hardly need them. A clear task, a strict check and a great deal of practice are enough.

## Practise, check, reinforce

:::steps
### Set a task
A maths problem whose result is known, or a program with tests.
### Try it several times
The model writes, for example, 16 different trains of thought.
### Check the result
Right gives 1 point, wrong 0. Nobody judges the path.
### Reinforce
What was better than the average of the group becomes more likely, and what was worse becomes less likely.
:::

This is **reinforcement learning** with verifiable rewards. The widely used method *GRPO* uses precisely this comparison within the group:

$$
\text{advantage}_i = \frac{r_i - \text{mean}(r)}{\text{std}(r)}
$$

:::widget GroupPractice

Nobody told the toy model which habit is good. It discovers this from the results alone.

## What emerged with DeepSeek-R1

In January 2025, DeepSeek reported an experiment. The model *R1-Zero* received only this kind of training, without a single sample train of thought. During training, its success in a difficult mathematics competition (AIME) rose from 16% to 71%. And its answers became longer and longer *by themselves*. It began to check its own work and to start again after errors, because that simply led to more points.

But it also mixed languages and was hard to read. So the finished *R1* was additionally given examples of clean trains of thought, and training for general helpfulness.

:::note Passing it on
The trains of thought of a large reasoning model can be used to [train small ones](/serving/distillation). DeepSeek also published such small models, and they calculated much better than their originals.
:::

## Limits

- **It needs a verifier.** For good poems or wise advice, there is no simple check.
- **It finds loopholes.** If tests can be tricked, the model learns the trick: for example, it alters the tests instead of the program.
- **All or nothing.** If no attempt ever succeeds, there is nothing to reinforce. The tasks must be neither too easy nor too hard.

:::quiz
All 16 attempts at a problem are wrong. What does the model learn from it?
- [ ] That all paths are bad
- [x] Nothing, because no attempt is better than the average
- [ ] The right solution
> If all rewards are equal, every advantage is 0. This is why the difficulty of the tasks matters so much.
:::

## Read the originals

- Shao and colleagues (2024), [DeepSeekMath](https://arxiv.org/abs/2402.03300): the GRPO method
- DeepSeek-AI (2025), [DeepSeek-R1](https://arxiv.org/abs/2501.12948)
