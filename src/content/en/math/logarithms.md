How often do you have to multiply 10 by itself to get 1,000? Three times. That is the **logarithm**: it asks for the exponent.

$$
\log_{10} 1000 = 3 \qquad\qquad \ln x = \text{logarithm with base } e \approx 2.718
$$

## Why models love logarithms

**They turn products into sums:**

$$
\ln(a \cdot b) = \ln a + \ln b
$$

The [probability of a text](/math/probability) is a product of many small numbers. For 1,000 tokens, it soon becomes so tiny that a computer rounds it to zero. The sum of the logarithms, on the other hand, is a perfectly ordinary number such as −2,300.

**They measure surprise.** The logarithm of a probability is 0 or negative. With a minus sign in front, it becomes a measure of surprise:

$$
\text{surprise} = -\ln p
$$

A certain event ($p = 1$) has surprise 0. The rarer something is, the greater the surprise. This is precisely the [loss](/training/loss) of a language model.

## Entropy: average surprise

How uncertain is an entire distribution? Average the surprise:

$$
H = -\sum_i p_i \ln p_i
$$

:::widget EntropyMeter

The entropy is greatest when all outcomes are equally likely, and zero when one is certain. Claude Shannon introduced this measure in 1948, to find out how far messages can be compressed. With base 2, the unit is the *bit*: one fair coin toss.

## Comparing two distributions

What if we *believe* in a distribution $q$, but in truth $p$ applies? Then the average surprise is the **cross-entropy**:

$$
H(p, q) = -\sum_i p_i \ln q_i
$$

It is always at least as large as the entropy of $p$. The excess is the **KL divergence**. It is 0 only when both are the same. Training a language model means making this excess small.

:::quiz
Which has the greatest entropy?
- [ ] A coin that always shows heads
- [ ] A fair coin
- [x] A fair die
> Six equally likely outcomes are more uncertain than two: $\ln 6 \approx 1.79$ against $\ln 2 \approx 0.69$.
:::

## Read the originals

- Shannon (1948), [A Mathematical Theory of Communication](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)
