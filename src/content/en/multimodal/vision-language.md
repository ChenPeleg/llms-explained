We have a language model that writes brilliantly but is blind, and an image encoder that sees but cannot speak. How do they get together? The simplest solution works amazingly well: with an adapter.

## The adapter

In 2023, *LLaVA* showed the recipe that many models still follow today:

:::steps
### See
An image encoder such as [CLIP](/multimodal/clip) turns the image into, for example, 576 vectors.
### Translate
A small network brings these vectors into the space in which the language model's word vectors live.
### Insert
The result is placed in the text like ordinary tokens, and the language model goes on writing.
:::

To the language model, an image looks like 576 words of a foreign language it soon understands. At first, only the small adapter is trained, then usually the language model as well.

:::widget ImageInSentence

## Grown together

Newer models often go further. They are trained on mixed data of text, images and sound *from the start*, instead of being joined afterwards. Such models are called **natively multimodal**. They can understand finer connections, but are much more expensive to build.

## What they still find difficult

- **Counting and measuring:** how many matches are there? Do these two lines cross? In 2024, a study showed that strong models failed at tasks any child can solve.
- **Left and right**, in front and behind.
- **Small writing**, if the [resolution](/multimodal/images-to-tokens) is not enough.
- **Expectation beats eye.** Show a dog with five legs, and many models will count four, because dogs have four.

:::warning Text in images is text
A model reads what is written in a picture. So a [prompt injection](/safety/prompt-injection) may also be hidden in a screenshot or on a poster.
:::

:::quiz
A model says that a clock shows ten past ten, although it shows half past four. What is a likely explanation?
- [x] In advertising photos, clocks almost always show ten past ten
- [ ] It cannot recognise clocks
- [ ] The image had too few colours
> The model relies on what is usual in its training data, instead of looking closely.
:::

## Read the originals

- Liu and colleagues (2023), [Visual Instruction Tuning](https://arxiv.org/abs/2304.08485) (LLaVA)
- Rahmanzadehgervi and colleagues (2024), [Vision Language Models Are Blind](https://arxiv.org/abs/2407.06581)
