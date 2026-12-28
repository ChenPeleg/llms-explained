Attention is ready. Now a feed-forward network joins it, and the two together form a block. Four blocks, a beginning and an end, and the GPT is complete.

## A block

```python
class Block(nn.Module):
    def __init__(self):
        super().__init__()
        self.norm1 = nn.LayerNorm(n_embd)
        self.attention = SelfAttention()
        self.norm2 = nn.LayerNorm(n_embd)
        self.feed_forward = nn.Sequential(
            nn.Linear(n_embd, 4 * n_embd),
            nn.GELU(),
            nn.Linear(4 * n_embd, n_embd),
        )

    def forward(self, x):
        x = x + self.attention(self.norm1(x))
        x = x + self.feed_forward(self.norm2(x))
        return x
```

First the characters [look at one another](/attention), then each one [thinks for itself](/transformer/feed-forward). The `x +` is important: each part only adds something to the [residual stream](/transformer/residual-stream) instead of replacing it. [Normalisation](/transformer/normalization) comes before each part.

## The whole model

```python
class GPT(nn.Module):
    def __init__(self):
        super().__init__()
        self.tokens = nn.Embedding(len(chars), n_embd)
        self.positions = nn.Embedding(block_size, n_embd)
        self.blocks = nn.Sequential(*[Block() for _ in range(n_layer)])
        self.norm = nn.LayerNorm(n_embd)
        self.head = nn.Linear(n_embd, len(chars))

    def forward(self, ids, targets=None):
        B, T = ids.shape
        x = self.tokens(ids) + self.positions(torch.arange(T))
        logits = self.head(self.norm(self.blocks(x)))
        if targets is None:
            return logits, None
        loss = F.cross_entropy(logits.view(B * T, -1), targets.view(B * T))
        return logits, loss
```

:::steps
### Beginning
Every character gets a vector for *what* it is and another for *where* it stands. Both are added.
### Middle
Four blocks, one after the other.
### End
`self.head` turns each vector into 65 scores, one for each possible next character.
### Error
If the answers are given, `cross_entropy` calculates the [loss](/training/loss).
:::

## How big is it?

:::widget GptBlueprint

With the settings of the script, the model has 816,705 parameters. GPT-3 has 175 billion, over 200,000 times as many, but no fundamentally different part.

:::note Heads cost nothing
Change `n_head`: the number of parameters stays the same. More heads only divide the same numbers differently.
:::

:::quiz
You double n_embd from 128 to 256. What happens to the attention and feed-forward parameters?
- [ ] They double
- [x] They grow about fourfold
- [ ] They stay the same
> The matrices are width × width. If both sides double, there are four times as many entries.
:::
