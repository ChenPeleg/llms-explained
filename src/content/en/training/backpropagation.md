[Gradient descent](/training/gradient-descent) needs the slope for every single parameter. Trying each of a billion parameters separately would take a billion runs. **Backpropagation** gets them all in one backward pass, for about the price of two or three forward passes.

## The chain rule

If $x$ affects $y$ and $y$ affects $L$, the effects multiply:

$$
\frac{dL}{dx} = \frac{dL}{dy} \cdot \frac{dy}{dx}
$$

If turning gear A once turns gear B three times, and turning gear B once turns gear C twice, then gear A turns gear C six times. A neural network is a long chain of such gears.

## A network you can follow

The smallest useful example: one neuron with input $x$, weight $w$ and bias $b$, and a target. Change the values, then follow the gradients from right to left.

:::widget BackpropGraph

At each node only two simple facts are needed:

- **Addition** passes the gradient on unchanged to both inputs.
- **Multiplication** passes it on multiplied by the *other* input.

A whole Transformer consists of such pieces, plus a few functions like softmax, with their own simple rules.

## Forward, then backward

:::steps
### Forward
Compute the output, and *keep* the intermediate results.
### Start at the end
The gradient of the loss with respect to itself is 1.
### Walk back
At each operation, use the stored values to pass the gradient to the inputs.
### Collect
When a parameter was used in several places, its gradients are added up.
:::

Those stored results explain why training needs much more memory than using a model. *Gradient checkpointing* saves memory by storing only some of them and recomputing the rest.

In practice nobody writes this by hand. Libraries such as PyTorch record the operations and do it when you call `loss.backward()`. Its history is told in [Winters and backpropagation](/history/winters-and-backprop).

:::quiz
In $L = w \cdot x$ with $w = 2$ and $x = 5$, what is the gradient of $L$ with respect to $w$?
- [ ] 2
- [x] 5
- [ ] 10
> At a multiplication, the gradient is the *other* input. Raising $w$ by a little raises $L$ by five times as much.
:::

## Read the originals

- Rumelhart, Hinton & Williams (1986), [Learning Representations by Back-propagating Errors](https://doi.org/10.1038/323533a0)
- Baydin and colleagues (2018), [Automatic Differentiation in Machine Learning: a Survey](https://arxiv.org/abs/1502.05767)
