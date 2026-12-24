Now we put everything together. A **neural network** is a chain of matrix multiplications with a small bend in between.

## A single neuron

A neuron forms the [dot product](/math/dot-product) of its inputs with its weights, adds a number (the *bias*), and sends the result through a simple curve, the **activation function**:

$$
\text{output} = f(w \cdot x + b)
$$

A **layer** is many neurons side by side, in other words a [matrix](/math/matrices): $f(Wx + b)$. A network is several layers one after another.

## Why the bend is needed

Without $f$, two layers would be nothing more than two matrices in a row, and these can be combined into *one*. A hundred layers would be no more capable than one. The bend makes the difference. Popular choices:

- **ReLU:** $\max(0, x)$. Negative becomes 0, positive stays.
- **tanh:** an S-shaped curve between −1 and 1.
- **GELU:** a smooth version of ReLU, common in Transformers.

## Train a network yourself

The task: separate blue points from orange ones. Each network has two inputs (the coordinates), one hidden layer, and one output. The background shows what it currently predicts at each place.

:::widget NetworkTrainer

Try the pattern "opposite corners" with one or two neurons, and then with eight. No *straight* line can solve it. This is the XOR problem that brought the first neural networks into disrepute in 1969, as told in the [history chapter](/history/winters-and-backprop).

## From here to a language model

A Transformer consists of the same parts: matrices, bends, softmax. It is merely larger, and [attention](/attention) lets the tokens exchange information. It is even trained in the same way as your little network: [measure the loss](/training/loss), calculate the [gradient](/math/slopes), take a small step.

:::quiz
What happens to a network with ten layers if you remove all activation functions?
- [ ] It learns faster
- [x] It can do no more than a single layer
- [ ] It becomes deeper
> A chain of matrices is just another matrix.
:::
