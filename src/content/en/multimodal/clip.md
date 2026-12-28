How does a model learn that the photo of a dog and the word "dog" belong together? In 2021, OpenAI used what the internet offers in abundance: pictures with a caption. 400 million pairs of them. The model is called **CLIP**.

## A game of matching pairs

Two networks work side by side. One turns images into vectors, the other texts. Then the game begins:

:::steps
### Shuffle a batch
Take, say, 1,000 images and their 1,000 captions.
### Compare everything
Calculate the [similarity](/embeddings/cosine-similarity) of each image with each text, a table of 1,000 × 1,000.
### Pull and push
The pairs that belong together, on the diagonal, should be similar. All the others should not.
:::

This is called **contrastive learning**. Nobody has to say *what* is in the picture. It is enough to know which text belongs to it.

:::widget ClipMatching

## What it can be used for

- **Recognising without training.** To tell apart dogs, cats and foxes, write "a photo of a dog", "a photo of a cat", "a photo of a fox", and take the most similar sentence. In this way, CLIP recognised the classes of a famous image test as well as a network trained specially for it, without ever having practised them.
- **Searching for images** with words: "sunset with a sailing boat".
- **Steering image generation.** Many [image generators](/multimodal/image-generation) get their understanding of the text from such an encoder.

## Where it fails

CLIP mainly notices *what* is in the picture, and much less *how* it is arranged. "A horse on an astronaut" and "an astronaut on a horse" look almost the same to it. The reason lies in the game: to pick the right caption from a thousand random ones, the individual words are usually enough.

:::quiz
How does CLIP learn which image and text belong together?
- [ ] People marked every object
- [x] Matching pairs must be more similar than all mixed-up ones in the batch
- [ ] It describes the image, and the text is compared
> The caption from the internet is the only label. The other captions in the batch serve as wrong answers.
:::

## Read the originals

- Radford and colleagues (2021), [Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/abs/2103.00020)
- Yuksekgonul and colleagues (2022), [When and Why Vision-Language Models Behave like Bags-of-Words](https://arxiv.org/abs/2210.01936)
