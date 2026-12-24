Let's follow one input all the way through GPT-2 small. The best way to understand a neural network is to track the *shape* of the data at every step. When the shapes make sense, the architecture makes sense.

The input is "The cat sat on the", which we take to be 5 tokens. We want the next one.

:::steps
### Token IDs: (5)
The tokenizer turns the text into 5 integers, each between 0 and 50,256.
### Token embeddings: (5, 768)
Each integer selects one row from a table of $50257 \times 768$. We now have 5 vectors.
### Add positions: (5, 768)
A second table holds a vector for each position from 0 to 1,023. Row 0 is added to the first token, row 1 to the second, and so on. The shape does not change.
### Block 1, attention: (5, 768) → (5, 768)
After normalisation, 12 heads each compute a $5 \times 5$ table of scores with the future masked out. Their outputs, 64 numbers each, are concatenated back to 768 and added to the stream.
### Block 1, feed-forward: (5, 768) → (5, 3072) → (5, 768)
Each of the 5 vectors is normalised, expanded, passed through GELU, compressed and added to the stream.
### Blocks 2 to 12: (5, 768)
The same again, eleven more times, with different weights in each block.
### Final normalisation: (5, 768)
One last LayerNorm.
### Logits: (5, 50257)
Each vector is compared with all rows of the embedding table. We now have 5 predictions, one after each token.
### Pick the next token: (1)
Take the *last* row, apply softmax, and choose. A likely choice is something like "floor", "bed" or "couch".
:::

## The same thing in code

This is essentially the whole model:

```python
def gpt2(token_ids):                       # (n,)
    n = len(token_ids)
    x = token_table[token_ids]             # (n, 768)
    x = x + position_table[:n]             # (n, 768)
    for block in blocks:                   # 12 times
        x = x + block.attention(block.norm1(x))
        x = x + block.feed_forward(block.norm2(x))
    x = final_norm(x)
    return x @ token_table.T               # (n, 50257)
```

Ten lines. What makes the model capable is not in the code. It is in the 124 million numbers inside those tables and blocks, and they come from [training](/training).

## Generating a longer text

Append the chosen token to the input and run again. The [KV-cache](/attention/kv-cache) avoids recomputing what has not changed.

:::quiz
Which is the only step in which the 5 tokens influence each other?
- [ ] The feed-forward layers
- [x] The attention layers
- [ ] The final projection to logits
> Everywhere else, each of the 5 rows is processed on its own.
:::
