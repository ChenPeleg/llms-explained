How many users fit on a GPU at the same time? That is decided by the [KV-cache](/attention/kv-cache). Each conversation needs its own, and nobody knows in advance how long it will be.

## Reserving is wasteful

The simple solution is to reserve room for the longest possible answer for each request, in one piece. If the answer is short, most of it stays empty. When the authors of *vLLM* examined existing systems in 2023, only 20% to 38% of the reserved cache memory held actual tokens.

## An idea from the 1960s

Operating systems solved the same problem long ago with **pages**. Memory is divided into small blocks of equal size. A program gets a new block only when it needs one, and the blocks may lie anywhere. A table remembers which belongs where.

**Paged attention** does the same with the KV-cache, for example in blocks of 16 tokens. Only the last block of each conversation is partly empty.

:::widget PagedMemory

## Sharing what is the same

With pages, another trick becomes easy. Many requests begin identically, with the same instructions to the assistant or the same long document. The blocks of this beginning need to exist only *once*, and all requests point to them. Only when one differs does it get its own block.

This saves not only memory. Whoever finds their beginning already in the cache can skip reading it. This is the technical basis of *prompt caching*, and why providers often charge less for repeated beginnings.

:::tip Practical consequence
Put what never changes at the *beginning* of a prompt: instructions, examples, documents. Put what changes at the end: the question, the date. A single different token at the beginning makes everything after it unusable for the cache.
:::

:::quiz
Why must the shared text stand at the *beginning*?
- [ ] The model reads the beginning more carefully
- [x] The cached values of a token depend on everything before it
- [ ] Blocks can only be stored in order
> If something different comes first, the hidden vectors of all later tokens change, and so do their keys and values.
:::

## Read the originals

- Kwon and colleagues (2023), [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180)
- Zheng and colleagues (2023), [SGLang](https://arxiv.org/abs/2312.07104)
