Nothing demystifies attention like computing it once yourself. We use three tokens, *cat*, *mat* and *it*, and vectors with only two numbers. Real models use dozens or hundreds of numbers per head, but every step is the same.

## The setup

We want the new vector for **it**. Suppose the projections already produced these toy numbers:

| Token | Key | Value |
|---|---|---|
| cat | $(2, 0)$ | $(10, 0)$ |
| mat | $(0, 1)$ | $(0, 10)$ |
| it | $(1, 1)$ | $(2, 2)$ |

The query of *it* is $q = (2, 1)$.

## The calculation

:::steps
### Compare: dot products
Multiply matching positions and add.
- cat: $2 \cdot 2 + 1 \cdot 0 = 4$
- mat: $2 \cdot 0 + 1 \cdot 1 = 1$
- it: $2 \cdot 1 + 1 \cdot 1 = 3$
### Scale: divide by √2
The vectors have two numbers, so $\sqrt{d_k} = \sqrt{2} \approx 1.41$. The scores become 2.83, 0.71 and 2.12.
### Normalise: softmax
Raise $e$ to each score: 16.92, 2.03 and 8.34. They add up to 27.29. Dividing by that sum gives the weights 0.62, 0.07 and 0.31.
### Mix: weighted sum of values
First number: $0.62 \cdot 10 + 0.07 \cdot 0 + 0.31 \cdot 2 \approx 6.8$. Second number: $0.62 \cdot 0 + 0.07 \cdot 10 + 0.31 \cdot 2 \approx 1.4$. (Computed with unrounded weights.)
:::

The new vector for *it* is about $(6.8, 1.4)$. It is now mostly made of *cat*. Information has moved from one token to another, and that is all attention ever does.

## Change the query

Move the sliders to change what *it* is looking for, and watch the weights and the result follow.

:::widget AttentionCalculator

Try to make *mat* win. Then try to give all three tokens equal weight. Which query does that?

:::details Answer
The query $(0, 0)$. It matches nothing in particular, so all scores are 0, and softmax of equal scores gives equal weights.
:::

:::quiz
If you add the same amount to all three scores before softmax, what happens to the weights?
- [ ] They all grow
- [x] Nothing changes
- [ ] They become equal
> Adding a constant $c$ multiplies every exponential by $e^c$, which cancels when dividing by the sum. Only *differences* between scores matter.
:::
