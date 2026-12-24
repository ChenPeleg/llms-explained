Model A solves 78 of 100 questions, model B 74. Is A better? Perhaps. Or it was simply lucky with the selection of questions.

## Every result fluctuates

Imagine choosing 100 *other* questions of the same kind. The result would be slightly different. How much, a simple formula tells us. For a share of correct answers $p$ with $n$ questions:

$$
\text{standard error} = \sqrt{\frac{p \, (1 - p)}{n}}
$$

In about 95% of cases, the true value lies within *two* standard errors. For $p = 0.76$ and $n = 100$ the standard error is about 4.3 points, so the range is about ±8.5 points. A difference of four points means almost nothing.

:::widget ChanceSimulator

Set both models to the *same* true ability and repeat the test. One of them almost always "wins".

## How many questions do you need?

The error shrinks with the *square root* of the number. For half the error, you need four times as many questions.

| Questions | Range at 75% correct |
|---|---|
| 100 | ±8.7 points |
| 400 | ±4.3 points |
| 1,600 | ±2.2 points |
| 10,000 | ±0.9 points |

## Tips

- **Same questions for both.** Then compare only those where the models *differ*. This removes the luck of an easy or hard selection.
- **Several runs.** With a [temperature](/inference/temperature) above 0, the same model answers differently each time.
- **State the range.** A number without uncertainty is only half a result.
- **Do not test until it fits.** Whoever compares twenty variants will find one that is better by pure chance.

:::quiz
A benchmark has 164 tasks. Model A solves 82%, model B 80%. What can you conclude?
- [ ] A is clearly better
- [ ] B is clearly better
- [x] The difference may well be chance
> The range is about ±6 points for each one. Two points are far within it.
:::

## Read the originals

- Miller (2024), [Adding Error Bars to Evals](https://arxiv.org/abs/2411.00640)
