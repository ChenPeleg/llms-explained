Translation turns a sequence of words into another one, usually of a different length and in a different order. In 2014 two groups found the same elegant solution: one network that reads, and one that writes.

## Encoder and decoder

:::steps
### Read
An [LSTM](/pre-transformer-techniques/lstm), the *encoder*, reads the source sentence word by word.
### Summarise
Its last state is a vector that should hold the meaning of the whole sentence.
### Write
A second LSTM, the *decoder*, starts from that vector and produces the translation one word at a time.
### Feed back
Each word it writes becomes the input for the next step, until it writes an end marker.
:::

Ilya Sutskever and colleagues at Google used two deep LSTMs like this and came close to the best statistical translation systems of the time.

## A telling trick

They noticed something odd: the translation improved clearly when the source sentence was fed in *backward*. The first source words then sat close to the first translated words, and the short distance made learning easier. A model that needs such a trick is telling you it has trouble with long distances.

## The bottleneck

The single vector has a fixed size. Five words fit easily. Fifty words, with names, numbers and side clauses, must fit into exactly the same space.

:::widget Bottleneck

Kyunghyun Cho and colleagues measured it in 2014: the quality of their network dropped quickly as sentences got longer. Sutskever's larger network, with its reversed input, held up much better, but it needed 8,000 numbers for each sentence.

## The way out

In 2014 Dzmitry Bahdanau, Kyunghyun Cho and Yoshua Bengio let the decoder look back at *all* the encoder's states, and choose at each word where to look. They called it an alignment model. We call it [attention](/attention/cross-attention).

The drop for long sentences nearly vanished. Three years later the Transformer asked the next question: if attention does the important work, do we need the recurrent network at all?

:::quiz
What exactly is the "bottleneck" of the first seq2seq models?
- [ ] The decoder can write only one word at a time
- [x] The whole source sentence must fit into one vector of fixed size
- [ ] The vocabulary is limited to 80,000 words
> Writing one word at a time is true even of today's models. The fixed vector is what attention removed.
:::

## Read the originals

- Sutskever, Vinyals & Le (2014), [Sequence to Sequence Learning with Neural Networks](https://arxiv.org/abs/1409.3215)
- Cho and colleagues (2014), [On the Properties of Neural Machine Translation](https://arxiv.org/abs/1409.1259)
- Bahdanau, Cho & Bengio (2014), [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473)
