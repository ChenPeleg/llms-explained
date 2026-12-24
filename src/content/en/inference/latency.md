Why does a chatbot hesitate at first and then write steadily? Because every answer has two phases that behave quite differently.

## Prefill and decode

:::steps
### Prefill: read the prompt
All prompt tokens are processed *in parallel*. This is heavy arithmetic, and it is limited by the calculating power of the GPU. It decides the **time to first token**.
### Decode: write the answer
Tokens come one by one. For each one, *all* the weights must be read from memory. This is limited by the speed of the memory, not by the calculation. It decides the **time per token**.
:::

## A quick estimate

For decoding, a surprisingly simple bound holds:

$$
\text{tokens per second} \le \frac{\text{memory bandwidth}}{\text{size of the weights}}
$$

:::widget LatencyCalculator

The numbers are idealised. Real systems reach perhaps half. For a single user, most of the calculating power sits idle during decoding, which is why servers process [many requests at once](/attention/kv-cache).

## What follows from this

- **Long prompts delay the start.** Long answers take long overall. Halving the answer usually saves more than halving the prompt.
- **Quantization speeds up decoding.** Weights with 4 bits instead of 16 are a quarter of the size, so four times as many passes fit through the memory.
- **Repeated beginnings can be saved.** If many requests start with the same instructions, their KV-cache can be stored and reused. This is called *prompt caching*.
- **Streaming feels faster.** The total time is the same, but reading can begin after the first token.

:::quiz
A model answers a very long document with a single word. Which phase takes most of the time?
- [x] Prefill
- [ ] Decode
- [ ] Both equally
> There is much to read and hardly anything to write.
:::

## Read the originals

- Pope and colleagues (2022), [Efficiently Scaling Transformer Inference](https://arxiv.org/abs/2211.05102)
