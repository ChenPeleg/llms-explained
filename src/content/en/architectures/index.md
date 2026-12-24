The [Transformer](/transformer) dates from 2017, and its basic plan is still in use. But almost every component has been replaced or refined since. This chapter shows what is different in today's models, and which designs try to go beyond the Transformer.

## Same plan, new parts

Choose a model and compare:

:::widget ArchitectureEvolution

The pattern is clear: the plan stays, and the parts become simpler, faster or more economical.

| Part | 2017 to 2019 | Today, usually |
|---|---|---|
| [Position](/embeddings/positional-encodings) | Learned or sine waves | RoPE |
| [Normalisation](/transformer/normalization) | LayerNorm, after the block | RMSNorm, before the block |
| [Feed-forward](/transformer/feed-forward) | ReLU or GELU | SwiGLU |
| [Attention](/attention/efficient-attention) | Every head has its own keys and values | Shared keys and values |
| Experts | One network for all tokens | Often a [mixture of experts](/architectures/mixture-of-experts) |

## Three pressures

New designs rarely arise out of love for theory. They are answers to three problems:

- **Compute is expensive.** A [mixture of experts](/architectures/mixture-of-experts) uses only part of the network for each token.
- **Texts are long.** [Long context](/architectures/long-context) needs new position methods and economical attention. [State space models](/architectures/state-space-models) do without attention.
- **Writing token by token is slow.** [Diffusion models](/architectures/diffusion) try to write many tokens at once.

:::key Evolution rather than revolution
Most improvements bring only a few percent. But together, and combined with better data and more compute, they make the difference between GPT-2 and today's models.
:::

:::quiz
What do the original Transformer and current language models have in common?
- [ ] The same activation function
- [x] Alternating attention and feed-forward blocks with residual connections
- [ ] The same position method
> The basic plan has remained. The individual parts have been exchanged.
:::
