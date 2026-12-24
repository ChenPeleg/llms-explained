Simply rounding everything works well with 8 bits. With 4 bits and below, it pays to think: *which* errors hurt, and which ones does nobody notice?

## Not every weight is equally important

What counts is not the error of a weight, but the error of the *result*. A weight that is always multiplied by tiny numbers may be wrong. One that meets large numbers may not.

To find out, a few hundred sample texts are sent through the model. This is called **calibration**. Three well-known methods make use of it:

:::steps
### LLM.int8(): spare the outliers
A few columns with extreme values are calculated in 16 bits, and all the rest in 8.
### GPTQ: compensate for errors
Round one weight after another. After each one, adjust the weights not yet rounded so that they make up for the error.
### AWQ: protect the important ones
Find the channels that meet large inputs, and scale them before rounding so that they lose less.
:::

:::widget ErrorCompensation

The demo shows the idea behind GPTQ on a small scale: after rounding, the individual weights are *further* from the original in part, but the result is closer.

## Quantizing during training

All these methods come after training. The alternative is to train the model with rounding from the outset, or for a while at the end, so that it gets used to it. This is **quantization-aware training**.

The most radical example is BitNet b1.58. Each weight is only −1, 0 or 1. Multiplying then becomes adding, subtracting or skipping. But such a model has to be trained that way from the start, and cannot be made by rounding an existing one.

## Not only weights

- **KV-cache:** it can be stored with 8 or 4 bits too, which helps with long texts.
- **Activations:** the intermediate results are harder to round, because they are different for each input.

:::warning Measure for your own purpose
An average hides much. Rare languages, long calculations and program code often suffer first. If in doubt, test the quantized model on your own task.
:::

:::quiz
What is calibration used for?
- [ ] To train the model further
- [x] To see which values typically flow through the model, and so which errors matter
- [ ] To measure the speed of the GPU
> The weights alone do not show which of them meet large inputs. Sample texts do.
:::

## Read the originals

- Frantar and colleagues (2022), [GPTQ](https://arxiv.org/abs/2210.17323)
- Lin and colleagues (2023), [AWQ](https://arxiv.org/abs/2306.00978)
- Ma and colleagues (2024), [The Era of 1-bit LLMs](https://arxiv.org/abs/2402.17764)
