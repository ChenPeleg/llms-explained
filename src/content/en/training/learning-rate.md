The best step size is not the same at the beginning, in the middle and at the end of training. So the learning rate follows a **schedule**.

## Warm up, then slow down

:::widget LearningRateSchedule

**Warmup.** In the first steps the parameters are random, gradients are large and [Adam's](/training/optimizers) averages are unreliable. A big step now could cause damage that takes long to repair. So the rate rises gradually from zero.

**Decay.** Later we are near a good region. Large steps would only bounce around it. Smaller steps let the model settle, and the loss drops a bit further. A smooth cosine curve is a popular shape, often ending at a tenth of the peak.

## How is the peak chosen?

- Run short experiments with several values. Take one somewhat *below* the point where training becomes unstable.
- Larger models generally need smaller learning rates. GPT-3 used $6 \times 10^{-4}$ for its smallest versions and $0.6 \times 10^{-4}$ for the largest.
- For very large models, trying many values at full size is unaffordable. Methods such as **µP** aim to make the best setting of a small model carry over to a large one.

## Batch size belongs to the picture

With a larger batch, the gradient is more reliable, and one can usually take a larger step. When changing the batch size, the learning rate has to be reconsidered as well. For Adam, scaling it with the *square root* of the batch size is a common starting point.

:::tip Reading a loss curve
- **Falls, then explodes:** the rate is too high, or a bad batch came by. Lower the peak or lengthen the warmup.
- **Falls extremely slowly from the start:** the rate is too low.
- **Flat from the first step:** probably a bug, not the learning rate.
:::

:::quiz
What is the purpose of warmup?
- [ ] To heat the GPUs to working temperature
- [x] To avoid harmful big steps while the gradients are still unreliable
- [ ] To read the data once before training
> The first steps are the most dangerous. After a few hundred or thousand steps the full rate is safe.
:::

## Read the originals

- Loshchilov & Hutter (2016), [SGDR: Stochastic Gradient Descent with Warm Restarts](https://arxiv.org/abs/1608.03983)
- Yang and colleagues (2022), [Tensor Programs V: Zero-Shot Hyperparameter Transfer](https://arxiv.org/abs/2203.03466)
