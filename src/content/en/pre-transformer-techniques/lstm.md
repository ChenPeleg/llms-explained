A plain [RNN](/pre-transformer-techniques/rnn) rewrites its whole memory at every word. **Long short-term memory** (LSTM), introduced by Sepp Hochreiter and Jürgen Schmidhuber in 1997, adds a second track for memory, and *gates* that decide what happens to it.

## A notebook with three guards

Next to the hidden state there is a **cell state** $c$, a kind of notebook. At each word, three gates, each a number between 0 and 1, make a decision:

- **Forget gate** $f$: how much of the old note to keep;
- **Input gate** $i$: how much of the new information to write down;
- **Output gate** $o$: how much of the note to show right now.

$$
c_t = f \cdot c_{t-1} + i \cdot \tilde{c}_t \qquad\qquad h_t = o \cdot \tanh(c_t)
$$

$\tilde{c}_t$ is the new candidate information. In a real LSTM the gates are computed from the current word and the previous state, so the network *learns* when to remember.

:::widget LstmCell

## Why the memory lasts

Look at the formula for $c_t$. The old memory is not pushed through a matrix and a tanh. It is only multiplied by $f$ and *added to*. If $f$ is close to 1, information and gradients pass through many steps almost unharmed.

You have met this idea before: the [residual stream](/transformer/residual-stream) of the Transformer is also a path on which things are added rather than replaced.

:::note The forget gate came later
The 1997 version had no forget gate. Felix Gers, Schmidhuber and Fred Cummins added it in 2000, so that the cell could reset itself. That version became the standard.
:::

## GRU: a lighter version

The **gated recurrent unit** (2014) merges the two states into one and uses two gates instead of three. It has fewer parameters, and for many tasks it is about as good.

## Golden years

Between about 2013 and 2017, LSTMs were everywhere: speech recognition, handwriting, translation at Google, text prediction on phones. ELMo's [contextual embeddings](/embeddings/contextual-embeddings) came from LSTMs as well.

One problem remained: they still read one word after another.

:::quiz
The forget gate is 1 and the input gate is 0. What happens to the cell state?
- [ ] It is erased
- [x] It is carried forward unchanged
- [ ] It is replaced by the new word
> Keep everything and write nothing: this is how an LSTM can hold on to a fact over many words.
:::

## Read the originals

- Hochreiter & Schmidhuber (1997), [Long Short-Term Memory](https://doi.org/10.1162/neco.1997.9.8.1735)
- Cho and colleagues (2014), [Learning Phrase Representations using RNN Encoder–Decoder](https://arxiv.org/abs/1406.1078)
