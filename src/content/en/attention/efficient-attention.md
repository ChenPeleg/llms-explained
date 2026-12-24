Attention has two bills: *computation*, which grows with the square of the text length, and *memory* for the KV-cache during generation. Many improvements of recent years reduce one or the other.

## Sharing keys and values

In standard multi-head attention, every query head has its own keys and values. Do they all need their own?

- **Multi-query attention (MQA)**, 2019: all query heads share a *single* key-value head. The cache shrinks dramatically, with some loss of quality.
- **Grouped-query attention (GQA)**, 2023: a compromise. Small groups of query heads share a key-value head. Quality stays close to the original while most of the saving remains. Llama 3 and many other open models use it.

:::widget KvSharing

DeepSeek-V2 introduced another route in 2024, **multi-head latent attention (MLA)**: store a compressed version of the keys and values, and expand it when needed.

## Same result, better use of hardware

**FlashAttention** (2022) changes no numbers at all. It noticed that much of the time goes into moving data to and from the GPU's main memory rather than into arithmetic. By computing the score table in small blocks that fit in fast on-chip memory, and never storing the full table, it runs several times faster and its memory use grows linearly with length instead of quadratically.

It is still $n^2$ work. It is just $n^2$ work done well.

## Looking at less

*Sparse* methods skip most pairs:

| Method | What each token sees | Example |
|---|---|---|
| Full attention | Everything before it | GPT-2 |
| Sliding window | Only the last $w$ tokens | Mistral 7B ($w = 4096$) |
| Window plus global tokens | Neighbours and a few special tokens | Longformer |

A window does not make a model blind beyond it. After two layers, information can travel two windows, after three layers three windows, and so on. It may fade along the way, though.

:::tip Exact or approximate?
FlashAttention gives the *same* answer faster. MQA, GQA, MLA and sliding windows define a *different* model, which must be trained that way or adapted by further training.
:::

:::quiz
A model has 32 query heads and 8 key-value heads. How large is its KV-cache compared with standard attention?
- [ ] The same size
- [x] One quarter
- [ ] One eighth
> $8 / 32 = 1/4$. Four query heads share each key-value head.
:::

## Read the originals

- Shazeer (2019), [Fast Transformer Decoding: One Write-Head is All You Need](https://arxiv.org/abs/1911.02150)
- Ainslie and colleagues (2023), [GQA](https://arxiv.org/abs/2305.13245)
- Dao and colleagues (2022), [FlashAttention](https://arxiv.org/abs/2205.14135)
- DeepSeek-AI (2024), [DeepSeek-V2](https://arxiv.org/abs/2405.04434)
- Beltagy, Peters & Cohan (2020), [Longformer](https://arxiv.org/abs/2004.05150)
- Jiang and colleagues (2023), [Mistral 7B](https://arxiv.org/abs/2310.06825)
