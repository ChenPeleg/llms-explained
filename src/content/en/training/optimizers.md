Plain [gradient descent](/training/gradient-descent) treats every parameter the same and forgets every step it took. Two simple improvements make it far better, and together they form **Adam**, the optimizer behind most language models.

## Improvement one: momentum

A ball rolling downhill does not change direction at every bump. **Momentum** keeps a running average of past gradients and moves along that. Noise cancels out, and steady directions add up.

$$
m \leftarrow \beta_1 m + (1 - \beta_1) \, g
$$

With $\beta_1 = 0.9$, the average looks back over roughly the last ten steps.

## Improvement two: a step size for each parameter

Some parameters always have large gradients, others tiny ones. Adam also tracks the average *squared* gradient $v$, and divides by its root:

$$
v \leftarrow \beta_2 v + (1 - \beta_2) \, g^2 \qquad\qquad \theta \leftarrow \theta - \eta \, \frac{\hat{m}}{\sqrt{\hat{v}} + \epsilon}
$$

A parameter with gradients around 100 and one with gradients around 0.01 now move by similar amounts. The hats mark a small correction for the first steps, when the averages have hardly begun.

## A race in a narrow valley

This valley is steep in one direction and almost flat in the other, which is hard for plain gradient descent.

:::widget OptimizerRace

In this small valley, momentum with a well-chosen learning rate does very well. Adam's advantage shows in real networks, where billions of parameters have very different slopes and nobody can tune a rate for each one.

## AdamW

Training usually includes *weight decay*: at every step, all weights shrink by a tiny fraction. This keeps them from growing without need. In 2017 Ilya Loshchilov and Frank Hutter pointed out that in Adam the shrinking should be applied *directly* to the weights, instead of being mixed into the gradient. That version, **AdamW**, is the usual choice for Transformers.

## The price

For each parameter, Adam stores two more numbers, $m$ and $v$. For a model of 7 billion parameters in 32 bits, that is an additional 56 GB on top of the weights and gradients.

:::note Newer candidates
Optimizers such as Lion, Sophia and Muon aim to need fewer steps or less memory. Some recent large models were trained with Muon. AdamW remains the reference they are compared with.
:::

:::quiz
What does dividing by $\sqrt{v}$ achieve in Adam?
- [x] Parameters with very different gradient sizes get comparable step sizes
- [ ] It removes the need for a learning rate
- [ ] It makes the model smaller
> It normalises each parameter by its own typical gradient size. The learning rate still sets the overall scale.
:::

## Read the originals

- Kingma & Ba (2014), [Adam: A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980)
- Loshchilov & Hutter (2017), [Decoupled Weight Decay Regularization](https://arxiv.org/abs/1711.05101)
