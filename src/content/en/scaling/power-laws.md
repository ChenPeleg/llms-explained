A **power law** is a relationship of the form $y = a \cdot x^{-k}$. Multiply $x$ by ten, and $y$ is always multiplied by the same factor, no matter where you start.

## Straight lines in disguise

On an ordinary chart, a power law drops steeply and then seems to flatten out. On a chart where both axes are logarithmic, it is a straight line. That is how the scaling laws were discovered.

:::widget PowerLawPlot

## What Kaplan and colleagues found

They trained many models of different sizes and measured the [loss](/training/loss). As long as the other two quantities are plentiful, it follows

$$
L(N) \propto N^{-0.076} \qquad L(D) \propto D^{-0.095} \qquad L(C) \propto C^{-0.050}
$$

The exponents are small, so progress is slow. With $C^{-0.05}$, ten times more compute multiplies the loss by $10^{-0.05} \approx 0.89$, an improvement of 11%. But the line stayed straight over many orders of magnitude, and showed no sign of an end.

## Why this mattered so much

Before that, a large training run was a gamble. With the law, you train a few *small* models, draw the line, and read off what the large one will achieve. The [GPT-4 report](https://arxiv.org/abs/2303.08774) says that its final loss was predicted accurately from models that used at most a ten-thousandth of the compute.

## The floor

The loss cannot fall to zero. Language itself contains surprise: nobody can know for certain how "I had lunch with" goes on. Later formulas therefore contain a constant, the *irreducible loss*. Only what lies above it can be reduced.

:::warning A pattern, not a law of nature
Scaling laws are fitted to measurements. They hold for a particular architecture, particular data and a certain range. Nobody has proved that the line must continue.
:::

:::quiz
A quantity follows $x^{-0.5}$. What happens when $x$ becomes 100 times larger?
- [ ] It becomes 100 times smaller
- [ ] It becomes 50 times smaller
- [x] It becomes 10 times smaller
> $100^{-0.5} = 1/\sqrt{100} = 1/10$.
:::

## Read the originals

- Hestness and colleagues (2017), [Deep Learning Scaling is Predictable, Empirically](https://arxiv.org/abs/1712.00409)
- Kaplan and colleagues (2020), [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361)
