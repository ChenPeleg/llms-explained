If you learn only one operation from this chapter, choose this one. The **dot product** takes two vectors and returns a *single number* that says how well they match.

## The recipe

Multiply matching numbers, then add everything up:

$$
u \cdot v = u_1 v_1 + u_2 v_2 + \dots + u_n v_n
$$

**Example:** $(2, 1) \cdot (3, 4) = 2 \cdot 3 + 1 \cdot 4 = 10$.

## What it looks like

The same number can also be written with the angle $\theta$ between the arrows:

$$
u \cdot v = \lVert u \rVert \, \lVert v \rVert \, \cos\theta
$$

- Same direction: large and positive.
- Right angle: exactly 0.
- Opposite directions: negative.

:::widget DotProductLab

## A question and its answer

Think of a film recommendation. A viewer has numbers for how much they like action, humour and romance: (5, 1, 0). A film has the numbers (4, 2, 1). The dot product, $20 + 2 + 0 = 22$, says that they fit well. A romance with (0, 1, 5) reaches only 1.

In a language model it is the same idea. In [attention](/attention/self-attention), each token asks a question (the query) and offers a description (the key). The dot product decides who listens to whom. And at the end of the model, the dot product of the final vector with every token's vector gives the scores for the next token.

## Length plays a part

Long vectors produce large dot products, even at a moderate angle. If only the *direction* is to count, divide by both lengths. What remains is $\cos\theta$, the [cosine similarity](/embeddings/cosine-similarity).

## Many at once

Usually one vector is compared not with a single other, but with thousands. Write them below each other as the rows of a [matrix](/math/matrices), and a single multiplication returns all the results:

$$
\begin{pmatrix} 4 & 2 & 1 \\ 0 & 1 & 5 \end{pmatrix} \begin{pmatrix} 5 \\ 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 22 \\ 1 \end{pmatrix}
$$

These are the two films from above, compared with our viewer in one go. Graphics cards are built for exactly this calculation. That is a large part of the reason why language models can be so big.

:::quiz
What is $(1, 2, 0) \cdot (3, -1, 5)$?
- [x] 1
- [ ] 5
- [ ] 10
> $1 \cdot 3 + 2 \cdot (-1) + 0 \cdot 5 = 3 - 2 + 0 = 1$.
:::
