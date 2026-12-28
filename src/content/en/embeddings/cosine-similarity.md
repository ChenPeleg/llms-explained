We keep saying that vectors are "close". How is that measured? The usual answer in language processing is to look at the *angle* between them.

## The formula

$$
\cos(\theta) = \frac{a \cdot b}{\lVert a \rVert \, \lVert b \rVert}
$$

The numerator is the dot product. The denominator divides by both lengths, so that only direction remains.

| Value | Meaning |
|---|---|
| 1 | Same direction |
| 0 | At right angles: unrelated |
| −1 | Opposite directions |

An example by hand, with $a = (3, 4)$ and $b = (4, 3)$. The dot product is $12 + 12 = 24$. Both lengths are 5. So the cosine is $24 / 25 = 0.96$.

## Real words

:::widget SimilarityExplorer

Some results are what you would expect, and one kind is a surprise. *Hot* and *cold* score high, and so do *good* and *bad*. Cosine similarity of word vectors measures "used in the same way", not "means the same".

## Three ways to compare

| Measure | Looks at | Remember |
|---|---|---|
| Dot product | Direction and length | Fastest; used inside [attention](/attention/self-attention) |
| Cosine | Direction only | The usual choice for search |
| Euclidean distance | Distance between the end points | Small means similar |

If all vectors have length 1, all three give the *same ranking*. That is why many systems normalise vectors once, when storing them, and then use the fast dot product.

:::warning Numbers are not comparable between models
A cosine of 0.7 may be high in one model and ordinary in another. Compare scores only within the same model, and choose thresholds by testing on your own data.
:::

## When length misleads

We search with the vector $(2, 1)$ and have three documents:

| Document | Dot product | Cosine |
|---|---|---|
| $(4, 2)$ | 10 | 1.00 |
| $(1, 3)$ | 5 | 0.71 |
| $(10, -2)$ | 18 | 0.79 |

The dot product puts the third document first, only because its vector is long. The cosine chooses the first one, which points in exactly the same direction. If you see the same few documents at the top of every search, look at their lengths.

:::quiz
Vector $b$ is exactly $10 \cdot a$. What is their cosine similarity?
- [ ] 10
- [x] 1
- [ ] 0.1
> The direction is the same, and the lengths cancel out.
:::
