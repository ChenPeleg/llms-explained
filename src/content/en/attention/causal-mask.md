A model that learns to predict the next word must not be able to see it. In training, though, the whole text is present at once. The **causal mask** is the blindfold that keeps the exercise honest.

## The problem

Suppose the training text is "the cat sat down". While predicting what follows "the cat", the answer *sat* sits right there in the input. Plain self-attention would simply look at it. The model would reach a perfect score in training and learn nothing useful.

## The solution: minus infinity

Before the softmax, every score that points to a *later* position is replaced with $-\infty$:

$$
\text{score}_{ij} = \begin{cases} \dfrac{q_i \cdot k_j}{\sqrt{d_k}} & j \le i \\ -\infty & j > i \end{cases}
$$

Since $e^{-\infty} = 0$, those positions get a weight of exactly zero, and the remaining weights still add up to 1. The allowed positions form a triangle:

| | the | cat | sat | down |
|---|---|---|---|---|
| **the** | ✓ | – | – | – |
| **cat** | ✓ | ✓ | – | – |
| **sat** | ✓ | ✓ | ✓ | – |
| **down** | ✓ | ✓ | ✓ | ✓ |

```python
n = scores.shape[-1]
future = torch.triu(torch.ones(n, n, dtype=torch.bool), diagonal=1)
scores = scores.masked_fill(future, float("-inf"))
weights = scores.softmax(dim=-1)
```

## An efficient side effect

Because position 1 cannot see position 2, and so on, a single pass over a text of 1,000 tokens gives 1,000 honest prediction exercises: predict token 2 from 1, token 3 from 1–2, and so on, all in parallel. This is one reason the approach trains so efficiently.

The mask also means that adding a new token never changes the results for earlier ones. The [KV-cache](/attention/kv-cache) depends on exactly this fact.

## Who does not use it?

Encoder models such as BERT see the whole text in both directions, because their job is to understand a finished text, not to continue it. A second kind of mask, the *padding mask*, hides filler tokens when texts of different lengths are processed together.

:::quiz
Why use $-\infty$ before softmax instead of setting weights to 0 after it?
- [ ] It runs faster on a GPU
- [x] The remaining weights then still add up to 1
- [ ] It lets future tokens contribute a little
> Zeroing weights afterwards would leave rows that sum to less than 1, computed as if the future tokens had counted.
:::
