Imagine standing on a hillside in thick fog, wanting to reach the valley. You cannot see it, but you can feel the slope under your feet. So you take a small step downhill, feel again, and repeat. That is **gradient descent**.

## The rule

The height is the loss. Your position is the set of all parameters $\theta$. The *gradient* $\nabla L$ points in the direction of the steepest climb, so we go the opposite way:

$$
\theta \leftarrow \theta - \eta \, \nabla L(\theta)
$$

$\eta$ is the **learning rate**, the size of the step. It is the most important number you choose in training.

:::widget GradientDescent

Try the extremes:

- Too small: progress is safe but painfully slow.
- About right: a quick path to the bottom.
- Too large: it jumps over the valley, back and forth, and may even fly out.

## A billion dimensions

The picture has one or two directions. A real model has billions. We cannot draw that, yet the rule is identical. High dimensions even help: to be stuck in a true pit, the ground would have to rise in *every* one of the billions of directions, which is unlikely. There is nearly always a way down.

## Stochastic: a sample is enough

Computing the exact slope would require reading all the training data for a single step. Instead we estimate it from a small random **batch**. The estimate is noisy, but it is thousands of times cheaper, and many rough steps beat one perfect step.

Larger batches give a steadier estimate and use many GPUs well. Beyond some size the extra precision no longer pays off.

:::quiz
The loss jumps up and down wildly and grows. What do you try first?
- [ ] A larger model
- [x] A smaller learning rate
- [ ] More training data
> The steps are probably too long and keep overshooting the valley.
:::

## Read the originals

- Robbins & Monro (1951), [A Stochastic Approximation Method](https://doi.org/10.1214/aoms/1177729586)
- McCandlish and colleagues (2018), [An Empirical Model of Large-Batch Training](https://arxiv.org/abs/1812.06162)
