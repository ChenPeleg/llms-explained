Training a model is expensive, but it happens once. Answering happens millions of times a day. This chapter is about the engineering that turns a finished model into a service: fast, affordable, and if you like, on your own laptop.

## Two goals that pull in opposite directions

- **Latency:** how long does *one* user wait?
- **Throughput:** how many tokens does the machine write for *all* users together?

A GPU that serves a single person is mostly bored. During [decoding](/inference/latency), it spends its time fetching the weights from memory. Once they are there, it can use them for many people at the same time. This is called **batching**.

:::widget ServingTradeoff

With each additional user, everyone waits a little longer, but the price per token falls steeply. At some point, calculating takes longer than fetching, and there is hardly anything left to gain.

## The tools of this chapter

- [Quantization](/serving/quantization): store the weights with fewer bits.
- [Quantizing well](/serving/quantization-methods): how to avoid losing quality in the process.
- [Continuous batching](/serving/batching): fill every free seat at once.
- [Paged memory](/serving/paged-memory): waste no room for the KV-cache.
- [Distillation](/serving/distillation): teach a small model what a large one knows.
- [At home](/serving/run-it-yourself): run a model on your own computer.

:::key The bottleneck is usually memory
Not calculating, but *storing* and *moving* numbers limits language models. Almost every trick in this chapter makes something smaller or moves it less often.
:::

:::quiz
Why does the price per token fall when many users are served at once?
- [x] The weights are fetched once and used for everyone
- [ ] Each user gets a smaller model
- [ ] The answers become shorter
> Fetching the weights is the expensive part. It costs the same for one user as for many.
:::
