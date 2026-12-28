This is the heart of the model, and the part with the most tricks in the code. It is still only about 25 lines.

## The code

```python
class SelfAttention(nn.Module):
    def __init__(self):
        super().__init__()
        self.qkv = nn.Linear(n_embd, 3 * n_embd, bias=False)
        self.out = nn.Linear(n_embd, n_embd)
        mask = torch.tril(torch.ones(block_size, block_size)).bool()
        self.register_buffer("mask", mask)

    def forward(self, x):
        B, T, C = x.shape
        q, k, v = self.qkv(x).chunk(3, dim=-1)
        # one row per head: (B, heads, T, C / heads)
        q, k, v = [
            t.view(B, T, n_head, C // n_head).transpose(1, 2) for t in (q, k, v)
        ]
        scores = q @ k.transpose(-2, -1) / (C // n_head) ** 0.5
        scores = scores.masked_fill(~self.mask[:T, :T], float("-inf"))
        x = F.softmax(scores, dim=-1) @ v
        return self.out(x.transpose(1, 2).reshape(B, T, C))
```

## Line by line

:::steps
### Three roles
`self.qkv` calculates [query, key and value](/attention/self-attention) in a single multiplication, and `chunk` cuts the result into three.
### Several heads
`view` splits the 128 numbers of each character into 4 [heads](/attention/multi-head) of 32 numbers. `transpose` moves the heads forward, so that PyTorch calculates each one separately.
### Scores
`q @ k.transpose(-2, -1)` compares every character with every other one. We [divide by the root](/attention/scaling) of the head's width.
### The mask
`masked_fill` sets all scores for later characters to minus infinity. After softmax they become 0. This is the [causal mask](/attention/causal-mask).
### Mix
`softmax(scores) @ v` adds up the values, weighted by attention.
### Back together
`reshape` puts the four heads next to each other again, and `self.out` mixes them.
:::

## Follow the shapes

Most errors in such code are about shapes. Write them down:

| Step | Shape |
|---|---|
| `x` | 32 × 64 × 128 |
| `q`, `k`, `v` | 32 × 4 × 64 × 32 |
| `scores` | 32 × 4 × 64 × 64 |
| after mixing | 32 × 4 × 64 × 32 |
| result | 32 × 64 × 128 |

The result has the same shape as the input. That is why blocks can be stacked as often as you like.

:::tip Test the mask
Change the last character of an input and calculate again. The results at all earlier positions must stay exactly the same. If they change, your model can see into the future.
:::

:::quiz
Why does scores have the shape 64 × 64 for each head?
- [ ] Because there are 64 heads
- [x] Because every one of the 64 characters rates every other
- [ ] Because each vector has 64 numbers
> One row for each character that asks, one column for each character that is looked at.
:::
