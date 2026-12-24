Solving a sudoku is hard. Checking a finished one takes a minute. In many tasks, *checking* is easier than *finding*, and this can be put to use: let a model write many solutions, and choose the best one with a **verifier**.

## Best of many

In 2021, researchers at OpenAI had a model write 100 solutions to each word problem, and a second model picked the most convincing one. This brought about as much as making the model thirty times larger.

:::widget VerifierPick

Notice two things. With a poor verifier, even a hundred attempts hardly help. And if the correct answer *never* occurs, the best verifier cannot find it.

## Judging results or steps?

- **Outcome:** was the final answer right? Easy to obtain, but a wrong path can arrive at the right result by chance.
- **Process:** was *every step* right? This shows exactly where something went wrong, but needs much more work.

In 2023, OpenAI had people rate 800,000 individual steps. A verifier trained on them chose correct solutions more often than one that knew only the final results.

## The best verifiers are not models

| Task | Verifier |
|---|---|
| Program | Run the tests |
| Calculation | Compare the number |
| Mathematical proof | A proof assistant such as Lean checks every step |
| Game | Who won? |
| Essay | No strict check. Only people or [models as judges](/evaluation/judges) |

This list explains a lot. In exactly the areas with strict verifiers, such as mathematics and programming, reasoning models have made the greatest progress.

:::warning Verifiers can be deceived
If you search for a long time for a solution that *pleases* the verifier, you will at some point find one that pleases it without being right. It is the same problem as with the [reward model](/finetuning/reward-model).
:::

:::quiz
A model solves a problem correctly in 10% of attempts. A perfect verifier picks from 20 attempts. How often is the result right?
- [ ] In 10% of cases
- [x] In about 88% of cases
- [ ] In 100% of cases
> At least one of the 20 is right with probability $1 - 0.9^{20} \approx 0.88$, and the perfect verifier finds it.
:::

## Read the originals

- Cobbe and colleagues (2021), [Training Verifiers to Solve Math Word Problems](https://arxiv.org/abs/2110.14168)
- Lightman and colleagues (2023), [Let's Verify Step by Step](https://arxiv.org/abs/2305.20050)
