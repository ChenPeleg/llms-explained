In September 2012, a neural network won an image recognition contest by such a margin that much of computer vision changed direction within a couple of years. The surprise was not the algorithm, which was mostly decades old. It was what happened when three ingredients finally met.

## The three ingredients

- **Data.** ImageNet, introduced in 2009 by Fei-Fei Li and colleagues, collected millions of labelled images. Its yearly contest used about 1.2 million training images in 1,000 categories.
- **Compute.** Graphics processors (GPUs) perform thousands of simple operations in parallel. Since 2007, CUDA had made them programmable for general work, and neural networks are mostly parallel multiplication and addition.
- **Techniques.** The ReLU activation, $\max(0, x)$, keeps gradients alive in deep networks. Dropout, which randomly silences neurons during training, reduces memorisation.

## AlexNet, 2012

Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton combined all three. Their eight-layer network had about 60 million parameters and trained on two consumer GPUs for five to six days. In the contest, the right label was missing from its top five guesses 15.3% of the time. The runner-up's figure was 26.2%.

:::note A name you will meet again
Ilya Sutskever went on to co-author the sequence-to-sequence paper in 2014 and to co-found OpenAI in 2015.
:::

## Going deeper

If eight layers are good, are fifty better? At first, no: very deep plain networks were *harder* to train and had higher error even on their own training data. In 2015, **ResNet** solved this with a simple shortcut. Instead of replacing its input, each block adds a correction to it:

$$
\text{output} = x + F(x)
$$

These *residual connections* let signals and gradients flow straight through, and made networks of over 100 layers practical. You will find the same `x + F(x)` in every [Transformer](/transformer) block.

## The wave spreads

Deep learning quickly took over speech recognition as well. In 2016 DeepMind's AlphaGo, combining deep networks with tree search, beat Lee Sedol, one of the world's strongest Go players, by four games to one.

Language resisted for longer. Images are grids of numbers, but text is a sequence of symbols, with meaning that depends on far-away words. To see how that was solved, we need to go back and follow the story of language.

:::quiz
What was mainly new in 2012 compared with the neural networks of the 1990s?
- [ ] The discovery of backpropagation
- [x] Large datasets and GPU computing, with techniques that made deep networks trainable
- [ ] The Transformer architecture
> Backpropagation was already well known, and the Transformer arrived five years later.
:::

## Read the originals

- Krizhevsky, Sutskever & Hinton (2012), *ImageNet Classification with Deep Convolutional Neural Networks*
- He and colleagues (2015), [Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385)
