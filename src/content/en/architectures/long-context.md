GPT-3 could take in 2,048 tokens at once, about four pages. Since 2024 there have been models that accept a million or more, an entire shelf of novels. What had to change?

## Three obstacles

**Compute.** In [attention](/attention/self-attention), every token looks at every other. Double the length means four times the comparisons.

**Memory.** The [KV-cache](/attention/kv-cache) grows with every token.

:::widget ContextCost

**Position.** A model trained on 4,000 tokens has never seen position 50,000. Without help, it fails there.

## Stretching the positions

[RoPE](/embeddings/positional-encodings) encodes positions as rotations. If you want to go four times as far, you can simply rotate four times more slowly. Position 8,000 then feels to the model like position 2,000. This is *position interpolation*. Refined versions such as **YaRN** stretch only the slow rotations, so that neighbouring tokens remain well distinguishable. A short additional training with long texts is enough to get used to it.

## Dividing attention

- **Sliding window:** each token looks only at the last few thousand. Because many layers lie on top of each other, information can still travel further. Some models alternate between layers with a window and layers with a full view.
- **Ring attention:** the text is distributed over many GPUs, which pass their keys and values around in a circle.

## Accepting is not the same as using

:::warning Lost in the middle
In 2023 Nelson Liu and colleagues hid an important passage at different points in long inputs. Many models found it at the beginning and at the end, but clearly less often in the middle.
:::

Newer models are much better at such *needle in a haystack* tests. But combining several facts from a long text remains harder than finding a single one. So a long context does not replace careful selection. In practice, it is worthwhile to put important things at the beginning or end and to leave out irrelevant ones.

:::quiz
A text becomes ten times longer. How does the number of attention comparisons grow with full attention?
- [ ] Tenfold
- [x] A hundredfold
- [ ] It stays the same
> Each of ten times as many tokens looks at ten times as many others.
:::

## Read the originals

- Chen and colleagues (2023), [Extending Context Window of Large Language Models via Positional Interpolation](https://arxiv.org/abs/2306.15595)
- Peng and colleagues (2023), [YaRN](https://arxiv.org/abs/2309.00071)
- Liu and colleagues (2023), [Lost in the Middle](https://arxiv.org/abs/2307.03172)
