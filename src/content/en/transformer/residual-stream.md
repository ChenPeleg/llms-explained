Look at any diagram of a Transformer and you will see arrows that skip around each layer. They look like an afterthought. In fact they are the backbone of the whole design.

## Add, don't replace

A plain layer replaces its input: $x \to F(x)$. A *residual* layer adds to it:

$$
x \leftarrow x + F(x)
$$

The layer only has to learn the *change*. If it has nothing useful to contribute, it can output something close to zero, and the information passes through untouched.

## Why depth needs this

Training sends a gradient backwards through all layers. In a plain network it is multiplied at every layer. If each multiplication shrinks it to 80%, then after 48 layers $0.8^{48} \approx 0.00002$ remains, and the early layers learn almost nothing.

With a residual connection, each step has the form $1 + \text{something}$. The 1 is a direct path, so the signal from the loss can reach even the first layer.

:::widget ResidualDepth

The idea comes from image recognition: the [ResNet](/history/deep-learning) of 2015.

## The stream view

A helpful way to picture it: each token owns a *stream*, a vector of 768 numbers in GPT-2 small, that flows from the bottom of the model to the top. Every attention layer and feed-forward network **reads** from it and **adds** its result to it.

:::steps
### Start
The stream holds the token's embedding: "this is the word *bank*, at position 3".
### After an early attention layer
Something is added: "the word *river* is nearby".
### After a feed-forward layer
Something is added: "so this is a riverbank, not a financial bank".
### At the end
The stream holds what is needed to predict the next token.
:::

The words in quotes are our interpretation. In reality these are directions in a space of 768 dimensions. But the picture explains real findings. An early layer can write information that a much later layer reads, and removing a single middle layer often does surprisingly little harm.

:::quiz
What does a residual connection let a layer do if it has nothing to add?
- [ ] Stop the computation early
- [x] Output nearly zero, leaving the information unchanged
- [ ] Reset the token to its original embedding
> $x + 0 = x$. A plain layer would have to learn to copy its input exactly, which is much harder.
:::

## Read the originals

- He and colleagues (2015), [Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385)
- Elhage and colleagues (2021), [A Mathematical Framework for Transformer Circuits](https://transformer-circuits.pub/2021/framework/index.html)
