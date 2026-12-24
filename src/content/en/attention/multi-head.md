One attention pattern per token is not enough. In "The tired cat slept on the mat", the word *slept* should find its subject (*cat*), its place (*mat*), and perhaps nearby words, all at once. A single softmax has to spread one budget over all of these.

**Multi-head attention** runs several smaller attentions side by side. Each *head* has its own $W_Q$, $W_K$ and $W_V$, so each can look for something different.

## How it is built

$$
\text{head}_i = \text{Attention}(XW_Q^i, XW_K^i, XW_V^i)
$$

$$
\text{MultiHead}(X) = \text{Concat}(\text{head}_1, \dots, \text{head}_h)\,W_O
$$

:::steps
### Split
Project the token vector into $h$ smaller sets of Q, K and V. With $d_{model} = 768$ and 12 heads, each head works with $768 / 12 = 64$ numbers.
### Attend
Every head computes its own attention, independently and in parallel.
### Concatenate
Put the 12 results of 64 numbers next to each other: 768 numbers again.
### Combine
Multiply by an output matrix $W_O$, which mixes what the heads found.
:::

## Try different heads

The heads below are hand-made examples of typical jobs. Choose a head, then a word, and see where it looks.

:::widget HeadExplorer

## More heads for the same price

Because each head is smaller, 12 heads of 64 numbers cost about as much as one head of 768. The number of heads mainly changes how the same capacity is *divided*:

| Model | $d_{model}$ | Heads | Numbers per head |
|---|---|---|---|
| Original Transformer (2017) | 512 | 8 | 64 |
| GPT-2 small | 768 | 12 | 64 |
| GPT-3 | 12,288 | 96 | 128 |
| Llama 2 7B | 4,096 | 32 | 128 |

In practice nobody writes a loop over heads. All of them are computed at once by reshaping the matrices:

```python
# x: (batch, n, d_model)
q = W_q(x).view(batch, n, heads, d_head).transpose(1, 2)  # (batch, heads, n, d_head)
```

:::quiz
A model has $d_{model} = 1024$ and 16 heads. How many numbers does each head work with?
- [ ] 1024
- [x] 64
- [ ] 16
> $1024 / 16 = 64$. The heads share the model's width between them.
:::
