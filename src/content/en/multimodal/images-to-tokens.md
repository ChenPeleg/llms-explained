A picture has no words and no order in which to read it. In 2020, a team at Google made a sentence out of it all the same. The title of their paper reveals the trick: "An Image is Worth 16x16 Words".

## Cut, flatten, translate

:::steps
### Cut
The image is divided into squares, the *patches*, usually 14 or 16 pixels wide.
### Flatten
Every pixel has three numbers for red, green and blue. A patch of $16 \times 16$ pixels becomes a list of $16 \cdot 16 \cdot 3 = 768$ numbers.
### Translate
A learned matrix turns this list into a vector of the desired length.
### Add the position
As with words, a [position](/embeddings/positional-encodings) is added. Otherwise the model would not know what lies next to what.
:::

:::widget PatchGrid

After that, everything runs as in an ordinary [encoder](/transformer/encoder). This model is called the **Vision Transformer**, ViT for short.

## How many tokens?

$$
\text{tokens} = \frac{\text{width}}{\text{patch}} \cdot \frac{\text{height}}{\text{patch}}
$$

An image of 224 × 224 pixels with patches of 16 gives $14 \cdot 14 = 196$ tokens. Twice the width *and* height give four times as many.

This explains a well-known weakness: if a photo of a letter is reduced to 224 pixels, the writing becomes unreadable, no matter how clever the model is. Many systems therefore cut large images into tiles and process each one in full sharpness.

## Without built-in knowledge

Earlier networks for images, called [convolutional networks](/pre-transformer-techniques/cnn), had it built in that neighbouring pixels belong together. The ViT must learn this itself. With little data it is worse, with very much data better.

:::quiz
An image of 448 × 448 pixels is cut into patches of 14 × 14. How many tokens are there?
- [ ] 32
- [ ] 196
- [x] 1,024
> $448 / 14 = 32$ patches per side, and $32 \cdot 32 = 1024$.
:::

## Read the originals

- Dosovitskiy and colleagues (2020), [An Image is Worth 16x16 Words](https://arxiv.org/abs/2010.11929)
