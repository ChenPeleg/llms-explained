You can read this book without being a mathematician. Behind every language model lie only a handful of ideas, and most of them can be *seen*. This chapter introduces them with pictures you can move.

## What you will need

- **[Vectors](/math/vectors):** lists of numbers that represent meaning.
- **[The dot product](/math/dot-product):** one number that says how well two vectors match.
- **[Matrices](/math/matrices):** machines that turn one vector into another.
- **[Slopes](/math/slopes):** how a small change affects the result. This is how models learn.
- **[Probability](/math/probability):** how to express uncertainty.
- **[Logarithms and entropy](/math/logarithms):** how to measure surprise.
- **[A neural network](/math/neural-network):** all of it together, in a network you train yourself.

## A model in one line

$$
\text{probabilities} = \text{softmax}\big(\text{matrix} \cdot \text{vector}\big)
$$

A large model does more or less this, thousands of times in a row, with a few simple functions in between. When you have read this chapter, you will understand every symbol in it.

:::tip How to read the formulas
Read a formula like a sentence. Look first at what comes out on the left. Then see what goes in. The details can wait until the example.
:::

## A little notation

| Symbol | Read as | Example |
|---|---|---|
| $x_i$ | the $i$-th number in $x$ | $x = (5, 7)$, so $x_2 = 7$ |
| $\sum_i x_i$ | add up all $x_i$ | $5 + 7 = 12$ |
| $x \in \mathbb{R}^{3}$ | $x$ is a list of 3 numbers | $(1, 0, 2)$ |
| $f(x)$ | what comes out when $x$ goes in | $f(x) = 2x$, so $f(3) = 6$ |

:::quiz
With $x = (2, 3, 4)$, what is $\sum_i x_i$?
- [ ] 24
- [x] 9
- [ ] 3
> The sign $\sum$ means add: $2 + 3 + 4 = 9$.
:::
