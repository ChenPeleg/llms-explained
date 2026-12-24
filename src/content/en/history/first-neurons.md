The idea of a neural network is older than the programmable computer in your pocket, and older than the term "artificial intelligence". It started as an attempt to understand the brain.

## 1943: a neuron as a logical switch

Warren McCulloch, a neurophysiologist, and Walter Pitts, a young logician, asked what a network of brain cells could compute. They simplified a neuron radically: it adds up its inputs, and it "fires" when the sum reaches a threshold.

$$
y = \begin{cases} 1 & \text{if } \sum_i w_i x_i \ge \theta \\ 0 & \text{otherwise} \end{cases}
$$

With suitable thresholds, such units can act as AND, OR and NOT gates, so networks of them can express any logical formula. What they could not do was *learn*. Somebody had to choose the connections.

## 1949: connections that change

The psychologist Donald Hebb proposed how learning might work in the brain: when one cell repeatedly helps to fire another, the connection between them grows stronger. The popular summary is "cells that fire together wire together". The idea that **knowledge is stored in connection strengths** is still how every neural network works. We call those strengths *weights*, or *parameters*.

## 1958: the perceptron learns

Frank Rosenblatt put the two ideas together. His perceptron adjusted its own weights from labelled examples, using a remarkably simple rule: do nothing when the answer is right, and nudge the weights toward the correct answer when it is wrong.

$$
w \leftarrow w + \eta \,(\text{target} - \text{prediction})\, x
$$

Here $\eta$ is the *learning rate*, the size of each nudge. Try it: train the perceptron on AND and OR, then try XOR ("one or the other, but not both").

:::widget PerceptronTrainer

## The XOR problem

A perceptron draws a single straight line and says "yes" on one side of it. AND and OR can be separated by one line. XOR cannot, no matter how long you train.

In 1969 Marvin Minsky and Seymour Papert published *Perceptrons*, a careful mathematical study of what such single-layer networks can and cannot compute. Adding a layer in the middle solves XOR, but nobody had yet popularised a practical way to *train* such a layer. Enthusiasm for neural networks faded for more than a decade.

:::key Why this still matters
The artificial neuron in today's language models is the same weighted sum. What changed is what surrounds it: smooth activation functions instead of a hard threshold, many layers, and a way to train them all together.
:::

:::quiz
Why can't a single perceptron learn XOR?
- [ ] Its learning rate is too small
- [x] No single straight line separates the "yes" points from the "no" points
- [ ] It needs more training examples
> More examples or a different learning rate do not help. The model itself can only draw one line.
:::

## Read the originals

- McCulloch & Pitts (1943), *A Logical Calculus of the Ideas Immanent in Nervous Activity*
- Hebb (1949), *The Organization of Behavior*
- Rosenblatt (1958), *The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain*
- Minsky & Papert (1969), *Perceptrons*
