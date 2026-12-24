The most useful benchmark for you is not in any ranking. It is the one you build yourself, from your own tasks. An afternoon is enough to begin.

## In five steps

:::steps
### Collect real cases
Take 30 to 50 genuine examples of what the model is supposed to do. Not the nice ones: include typing errors, missing information and strange requests.
### Write down what is good
For each case, note what a correct answer must contain and what it must not. If you cannot say it, the model cannot know it either.
### Check automatically where possible
Is the number right? Is the JSON valid? Does the required name occur? Such checks are fast and never tired.
### Leave the rest to a judge
Use yourself or [a model](/evaluation/judges) for tone and completeness.
### Repeat with every change
A new prompt, a new model, new instructions: run everything again and compare.
:::

## Pay attention to the mistakes

A single number says *that* something is wrong. Only reading says *what*. Sort the wrong answers into groups:

:::widget ErrorAnalysis

Usually, a few kinds of error cause most of the damage. Fix the most frequent one first and measure again.

## Common traps

- **Too few cases.** With 30 examples, one more correct answer is 3 points. Pay attention to [chance](/evaluation/chance).
- **Testing on what you optimised.** If you change the prompt until all 30 cases work, it may fit only those. Keep some cases back that you look at only at the end.
- **Forgetting cost and speed.** A model that is 1% better and costs ten times more is rarely the right choice.

:::tip Every complaint is a test case
If a user reports a bad answer, add it to the collection. That way the same mistake never returns unnoticed.
:::

:::quiz
You have adjusted your prompt to 40 examples, and now all 40 work. How good is it on new cases?
- [ ] Also 100%
- [x] That can only be said by examples you have not used so far
- [ ] Certainly below 50%
> The prompt may have been fitted to precisely these examples, like [overfitting](/training/overfitting) in training.
:::
