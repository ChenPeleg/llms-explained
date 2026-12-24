A chat model writes one token at a time. Each new token needs to attend to everything before it. Done naively, the model would re-read the whole conversation for every single token. The **KV-cache** is the simple trick that avoids this.

## The wasted work

To write token 101, the model needs the keys and values of tokens 1 to 100. But it already computed them while writing token 100. Thanks to the [causal mask](/attention/causal-mask), earlier tokens never see later ones, so their keys and values *cannot have changed*.

So keep them:

:::steps
### Prefill
Process the entire prompt in one parallel pass, and store the keys and values of every layer.
### Decode one token
For the newest token only, compute its query, key and value.
### Attend and append
Compare the query with all stored keys, then add the new key and value to the cache.
### Repeat
Every step now processes one token instead of the whole text.
:::

To produce $n$ tokens without a cache, the model processes $1 + 2 + \dots + n \approx n^2/2$ tokens. With a cache, it processes $n$.

:::note Why only K and V?
The query of an old token was used to compute that token's own output, which is finished. Later tokens bring their own queries, but they still need old keys and values.
:::

## The price is memory

The cache holds two vectors per token, for every key-value head in every layer:

$$
\text{bytes} = 2 \times \text{layers} \times \text{KV heads} \times d_{\text{head}} \times \text{tokens} \times \text{batch} \times \text{bytes per number}
$$

:::widget KvCacheCalculator

Compare Llama 2 7B with Llama 3 8B. The models are of similar size, but the newer one needs a quarter of the memory per token. It uses fewer key-value heads, an idea explained in [Efficient Attention](/attention/efficient-attention).

## What this explains in daily use

- **The first token takes longer.** The model is prefilling your prompt. After that, tokens arrive at a steady pace.
- **Long conversations cost more**, even when the answer is short: the cache occupies scarce GPU memory.
- **Prompt caching** discounts at API providers work by keeping the cache of a repeated beginning, such as a long system prompt, and reusing it.

:::quiz
Why can the keys and values of earlier tokens be reused?
- [ ] They are identical for all tokens
- [x] With causal masking, later tokens never change the results of earlier ones
- [ ] Softmax does not need them after the first step
> In a model that also looks forward, such as BERT, adding a token could change every other token's representation.
:::
