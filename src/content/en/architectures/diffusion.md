Every model so far writes from the first word to the last. Painters work differently: first a rough sketch, then more and more detail, everywhere at once. **Diffusion models** create images in this way. Can text be written like that too?

## Learning to undo damage

For images, noise is added step by step until nothing is recognisable, and a model learns to take it away again. Text has no "slightly noisy" letters. So the damage usually consists of *covering up* tokens:

:::steps
### Destroy
Take a text and replace a random share of its tokens with a mask, sometimes 10%, sometimes 90%.
### Learn
The model predicts the masked tokens and can look in both directions while doing so.
### Write
Start with nothing but masks. Predict everything, keep the predictions of which the model is most certain, and repeat.
:::

This is reminiscent of [BERT](/training/masked-lm). The difference: BERT masks 15% and is not meant to write. Here, any amount is possible, up to 100%.

:::widget DiffusionWriter

## What speaks for it

- **Speed.** Many tokens per step instead of one. With 20 steps for 200 tokens, that is ten tokens per step.
- **Looking ahead.** The end of a sentence can be settled before the middle. This helps with filling gaps and with texts that must follow a strict form.

## What speaks against it

- Each step costs a pass over the *entire* text, and the [KV-cache](/attention/kv-cache) cannot be used directly.
- If two uncertain positions are filled in at the same time, they may not fit together: "New" and "Angeles".
- The length usually has to be fixed in advance. Common remedies work in blocks: from block to block in order, and within a block by diffusion.

Models such as LLaDA (8 billion parameters, 2025) show that the method can keep up with ordinary models of the same size. Whether it will prevail for language is open.

:::quiz
What does a diffusion language model start with when writing?
- [ ] With the first word
- [x] With a text consisting only of masks
- [ ] With a random image
> All positions are hidden at first, and are gradually revealed, in any order.
:::

## Read the originals

- Austin and colleagues (2021), [Structured Denoising Diffusion Models in Discrete State-Spaces](https://arxiv.org/abs/2107.03006)
- Nie and colleagues (2025), [Large Language Diffusion Models](https://arxiv.org/abs/2502.09992)
