Ideas get the credit, but hardware and data often decided *when* an idea could work. This page tells the quieter half of the story.

## From one machine per lab to many chips per model

- **1958.** The perceptron was first shown in public, simulated on an IBM 704, a room-sized computer capable of thousands of operations per second.
- **1990s.** LeCun's digit reader ran on workstations and early signal-processing chips. Networks had tens of thousands of weights.
- **2012.** AlexNet used two gaming GPUs, together capable of trillions of operations per second.
- **2016.** Google announced the TPU, a chip designed specifically for neural networks.
- **2020s.** The largest models train on many thousands of accelerators working together for weeks or months.

## Why graphics chips?

Drawing a 3D scene means applying the same simple arithmetic to millions of pixels at once. A neural network layer means applying the same simple arithmetic to millions of weights at once. Both come down to **matrix multiplication**, so chips built for games turned out to be nearly ideal for learning.

A CPU has a few powerful cores for varied work. A GPU has thousands of simple ones for identical work.

## Where the text came from

| Period | Typical training text | Approximate scale |
|---|---|---|
| 1960s | Brown Corpus | 1 million words |
| 1990s | Penn Treebank, news text, parliament records | Millions to hundreds of millions of words |
| 2018 | BERT: books and English Wikipedia | About 3 billion words |
| 2020 | GPT-3: mostly filtered web pages | About 300 billion tokens |
| 2024 | Llama 3: web, code and many languages | About 15 trillion tokens |

A token is roughly three quarters of an English word.

:::note Reading speed
At 250 words a minute, eight hours a day, a person reads about 44 million words a year. GPT-3's training text would take one reader roughly 5,000 years.
:::

## Better software counts too

Automatic differentiation libraries such as Theano, TensorFlow (2015) and PyTorch (2016) made backpropagation something you get for free: you write the forward computation, and the library derives the rest. New ideas could be tested in days instead of months.

:::quiz
Why did GPUs suit neural networks so well?
- [ ] They have a few very powerful cores
- [x] They do the same simple arithmetic on many numbers in parallel
- [ ] They store more data than a hard disk
> Rendering and neural networks both rely on large matrix computations that split into many identical pieces.
:::

## Read more

- Devlin and colleagues (2018), [BERT](https://arxiv.org/abs/1810.04805)
- Brown and colleagues (2020), [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165)
- Llama Team (2024), [The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
