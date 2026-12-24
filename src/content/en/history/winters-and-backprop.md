Between 1970 and 2005 neural networks were rarely fashionable. Yet most of the machinery behind today's models was invented in exactly those years.

## What is an AI winter?

An AI winter is a period when disappointment leads to cuts in funding and interest. Two are usually named:

- **The 1970s.** Britain's Lighthill report (1973) criticised AI for failing to scale beyond toy problems, and research funding shrank in the UK and the US.
- **The late 1980s and early 1990s.** Expert systems, programs built from thousands of handwritten if-then rules, had become an industry. They proved expensive to maintain and brittle outside their narrow domain, and the market collapsed.

## The credit assignment problem

Imagine a network with several layers that gives a wrong answer. Which of its many weights is to blame, and by how much? This is the *credit assignment problem*, and it is why multi-layer networks could not be trained easily.

**Backpropagation** answers it with the chain rule from calculus. It computes the error at the output, then passes the blame backwards, layer by layer, until every weight knows which way to move.

:::steps
### Forward
Run the input through the network and compute a prediction.
### Compare
Measure how wrong the prediction is with a *loss* function.
### Backward
Use the chain rule to compute how the loss changes with respect to each weight, starting from the last layer.
### Update
Move every weight a small step in the direction that lowers the loss. Repeat.
:::

The method has several inventors. Seppo Linnainmaa described the underlying automatic differentiation in 1970, and Paul Werbos proposed applying it to neural networks in the 1970s. In 1986 David Rumelhart, Geoffrey Hinton and Ronald Williams made it famous by showing that hidden layers learn useful internal representations on their own.

## Networks with structure

With a training method in hand, researchers designed networks shaped for their data:

| Year | Idea | What it added |
|---|---|---|
| 1980 | Neocognitron (Fukushima) | Layers that detect local visual patterns |
| 1989 | Convolutional networks trained with backpropagation (LeCun and colleagues) | Reading handwritten digits |
| 1990 | Simple recurrent network (Elman) | A memory for sequences such as sentences |
| 1997 | LSTM (Hochreiter & Schmidhuber) | Gates that protect the memory over long spans |

LSTM solved a specific failure. When the error signal is passed back through many steps it tends to shrink toward zero, so the network cannot learn long-range connections. This is the *vanishing gradient* problem, and you can explore it in [the next chapter](/pre-transformer-techniques).

## Why it did not take off yet

The recipes were there, but computers were slow and labelled datasets small. In the 1990s and early 2000s, methods such as support vector machines often matched or beat neural networks with far less trouble. A small community kept working on them anyway. Yoshua Bengio, Geoffrey Hinton and Yann LeCun later shared the 2018 Turing Award for this work.

:::quiz
What does backpropagation compute?
- [ ] The best number of layers for a network
- [x] How much each weight contributed to the error
- [ ] The correct answers for unlabelled data
> It gives the gradient of the loss with respect to every weight, which tells the optimizer how to change each one.
:::

## Read the originals

- Rumelhart, Hinton & Williams (1986), *Learning representations by back-propagating errors*
- Elman (1990), *Finding Structure in Time*
- Hochreiter & Schmidhuber (1997), *Long Short-Term Memory*
