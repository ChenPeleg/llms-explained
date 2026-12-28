"What is wrong with this plant?" together with a photo. "Turn this drawing into a website." "Read me this menu." Models that handle not only text but also images, sound or video are called **multimodal**.

## One idea for everything

A [Transformer](/transformer) does not know what a word is. It knows only a sequence of vectors. So anything can be processed that can be turned into a sequence of vectors:

| Kind | A "token" is, for example |
|---|---|
| Text | [A piece of a word](/tokenization) |
| Image | [A small square](/multimodal/images-to-tokens) of 16 × 16 pixels |
| Sound | [A short moment](/multimodal/sound) of a fraction of a second |
| Video | A square in one of many frames |

:::widget ModalityTokens

Text is astonishingly compact. A page of text needs fewer tokens than a good photo, and video is by far the most expensive.

## Understanding and creating

Two directions must be distinguished:

- **Reading in:** image or sound to text. For this, [images and language are connected](/multimodal/vision-language).
- **Producing:** text to image or sound. This is often done by [diffusion models](/multimodal/image-generation), and increasingly by the language models themselves.

:::key The common language is the vector
When the photo of a dog and the word "dog" lie near each other in the same space, the model can move freely between them. How to get there is the subject of [the page on CLIP](/multimodal/clip).
:::

:::quiz
Why can the same architecture process text, images and sound?
- [ ] Because images are first described in words
- [x] Because it only needs a sequence of vectors, whatever they stand for
- [ ] Because all three have the same file format
> The special part is only the translation into vectors. After that, everything runs as usual.
:::
