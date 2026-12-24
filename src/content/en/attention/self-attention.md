In *self*-attention, a sequence attends to itself: queries, keys and values all come from the same tokens. The first question is how one token vector turns into three.

## Three learned projections

Each token enters the layer as a vector $x$ with $d_{model}$ numbers. The model multiplies it by three matrices:

$$
q = x W_Q \qquad k = x W_K \qquad v = x W_V
$$

$W_Q$, $W_K$ and $W_V$ are *learned* in training and shared by all positions. The layer has no built-in idea of grammar or reference. If pointing from pronouns to nouns helps predict text, training shapes these matrices so that it happens.

:::details Why not simply compare the token vectors themselves?
Two reasons. First, a plain comparison is symmetric: "it" would be exactly as relevant to "cat" as "cat" is to "it". Separate queries and keys allow one-way relationships. Second, a token usually matches itself best, so it would mostly look at itself. Projections let it look for something *different* from what it is.
:::

## The four steps

:::steps
### Compare
Take the dot product of the query with every key. A large result means "this is what I was looking for".
### Scale
Divide the scores by $\sqrt{d_k}$, so they stay in a comfortable range.
### Normalise
Apply softmax. The scores become positive weights that add up to 1.
### Mix
Multiply each value by its weight and add them up. The result is the token's new, context-aware vector.
:::

For a whole sequence of $n$ tokens these steps become matrix multiplications, and $QK^\top$ is an $n \times n$ table with one score for every pair of tokens.

## In code

```python
import torch, math

def attention(x, W_q, W_k, W_v):        # x: (n, d_model)
    q, k, v = x @ W_q, x @ W_k, x @ W_v  # each (n, d_k)
    scores = q @ k.T / math.sqrt(k.shape[-1])   # (n, n)
    weights = scores.softmax(dim=-1)            # every row sums to 1
    return weights @ v                          # (n, d_k)
```

## Two properties worth remembering

- **Distance does not matter.** Token 1 and token 1,000 are compared as directly as two neighbours. A recurrent network would have to carry the information through 999 steps.
- **Order does not matter either.** Shuffle the words and each one gets the same result as before. Attention sees a *set*, so word order must be added separately, with [positional encodings](/embeddings/positional-encodings).

:::warning The price
Comparing every pair costs $n^2$. Doubling the length of the text quadruples the number of scores. See [Efficient Attention](/attention/efficient-attention).
:::

:::quiz
What do the matrices $W_Q$, $W_K$ and $W_V$ contain?
- [ ] Attention scores for the current sentence
- [ ] Grammar rules written by linguists
- [x] Weights learned in training and used at every position
> The scores change with every sentence. The matrices are fixed once training ends.
:::
