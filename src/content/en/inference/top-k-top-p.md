A vocabulary has around 100,000 tokens. Most of them make no sense at a given point, and each has a tiny probability. But together, this *long tail* can add up to several percent. Draw often enough, and nonsense will come up. The cure: cut off the tail before drawing.

## Top-k: a fixed number

Keep the $k$ most likely tokens, drop the rest, and rescale so the sum is 1 again.

The weakness is that $k$ is always the same. After "Tokyo is the capital of", one token makes sense, and $k = 50$ lets in 49 wrong ones. After "My favourite food is", hundreds would be fine, and $k = 50$ is too strict.

## Top-p: a fixed share

**Top-p**, or *nucleus sampling*, adapts. It keeps the smallest group of top tokens whose probabilities together reach $p$, for example 90%. When the model is certain, that may be a single token. When it is unsure, it may be hundreds.

## Min-p: relative to the favourite

A newer variant keeps every token that is at least, say, 5% as likely as the *favourite*. It also adapts, and holds up better at high temperatures.

:::widget SamplingLab

## How they work together

The usual order is temperature first, then the cut, then the draw. A higher temperature thickens the tail, so a cut becomes more important.

:::tip In practice
Change *one* knob. Start with temperature alone and top-p between 0.9 and 1. If you set several filters at once, it becomes hard to tell which one has which effect.
:::

:::quiz
The probabilities are 60%, 25%, 10% and 5%. Which tokens does top-p with $p = 0.8$ keep?
- [ ] Only the first
- [x] The first two
- [ ] The first three
> 60% is not enough. 60% + 25% = 85% reaches 80%, so two tokens remain. After rescaling they have about 71% and 29%.
:::

## Read the originals

- Fan, Lewis & Dauphin (2018), [Hierarchical Neural Story Generation](https://arxiv.org/abs/1805.04833): top-k
- Holtzman and colleagues (2019), [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751): top-p
- Nguyen and colleagues (2024), [Min-p Sampling](https://arxiv.org/abs/2407.01082)
