A **vector** is a list of numbers. That is all. But the same list can be seen in two ways, and switching between them is half the art.

- **As data:** (72, 181) could be a person's weight and height.
- **As an arrow:** the numbers say how far to go right and how far to go up.

## Adding and stretching

Two things can be done with vectors, and language models do both constantly.

**Add** them, number by number. As arrows, you place one at the tip of the other:

$$
(2, 1) + (1, 3) = (3, 4)
$$

**Multiply** by a number. The arrow becomes longer or shorter, and with a negative number it turns around:

$$
2 \cdot (2, 1) = (4, 2)
$$

:::widget VectorPlayground

A mix like $a \cdot u + b \cdot v$ is called a *linear combination*. [Attention](/attention) does exactly this: it mixes vectors, using attention weights as the numbers $a$ and $b$.

## How long is a vector?

With Pythagoras, from school:

$$
\lVert x \rVert = \sqrt{x_1^2 + x_2^2 + \dots + x_n^2}
$$

The vector (3, 4) has length $\sqrt{9 + 16} = 5$.

## More than three dimensions

In language models, vectors have hundreds or thousands of numbers. Nobody can picture that, and nobody needs to. The rules stay exactly the same: add number by number, multiply every number, calculate length with squares.

One thing is different, though: in high dimensions there is an enormous amount of room. Two random arrows are almost always nearly at right angles. This allows a model to store [many meanings](/embeddings) without them getting in each other's way.

## How far apart are two vectors?

Subtract one from the other, and calculate the length of what is left. For $(5, 6)$ and $(2, 2)$:

$$
(5, 6) - (2, 2) = (3, 4), \qquad \lVert (3, 4) \rVert = 5
$$

The difference is an arrow too: it leads from the second point to the first. In [word vectors](/embeddings/analogies), such arrows carry meaning. The arrow from *man* to *woman* is similar to the one from *king* to *queen*.

:::quiz
What is $3 \cdot (1, 2) + (0, 1)$?
- [ ] (3, 3)
- [x] (3, 7)
- [ ] (4, 6)
> First stretch: (3, 6). Then add: (3, 7).
:::
