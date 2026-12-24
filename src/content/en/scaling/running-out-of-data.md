Balanced scaling needs ever more text. But people write only so fast. When will the useful text run out?

## An estimate

Pablo Villalobos and colleagues at Epoch AI estimated the public human text of usable quality at about 300 trillion tokens. The uncertainty is large: between 100 and 1,000 trillion. Llama 3 was trained on over 15 trillion tokens in 2024. How long this lasts depends on how fast the hunger grows.

:::widget DataStock

The authors expected the point to be reached between 2026 and 2032 if the trend continues.

## What can be done?

- **Read it more than once.** Niklas Muennighoff and colleagues showed that up to about four repetitions are almost as valuable as fresh text. After that, the benefit quickly fades.
- **Filter better.** Good text teaches more per token. Careful selection can replace a lot of volume.
- **Use other sources.** Transcribed speech, images and video contain much that has never been written down.
- **Generate data.** Models can write exercises, explanations and translations. This works especially well where the result can be *checked*, as with mathematics and code.

## Is training on model output dangerous?

If a model learns only from the output of its predecessor, generation after generation, the rare and unusual disappears first. Ilia Shumailov and colleagues named this *model collapse*. However, it occurs mainly when generated text *replaces* human text. When it is added to it and selected carefully, it is helpful, and today this is common practice.

:::quiz
Which way of stretching the data becomes useless quickly?
- [ ] Careful filtering
- [x] Repeating the same text many times
- [ ] Verified, generated exercises
> A few repetitions are fine. After that, the model begins to memorise instead of learning anything new.
:::

## Read the originals

- Villalobos and colleagues (2022, updated 2024), [Will we run out of data?](https://arxiv.org/abs/2211.04325)
- Muennighoff and colleagues (2023), [Scaling Data-Constrained Language Models](https://arxiv.org/abs/2305.16264)
- Shumailov and colleagues (2024), [AI models collapse when trained on recursively generated data](https://www.nature.com/articles/s41586-024-07566-y)
