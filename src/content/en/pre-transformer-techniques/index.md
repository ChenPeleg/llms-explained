Before Transformers, people built spam filters, search engines and translators with much simpler tools. Studying them is not nostalgia. Each one solved a real problem, hit a wall, and the next idea was shaped by that wall. Several are still in daily use.

## One question, many answers

The question of the whole field is: *how do we represent a text so that a computer can use it?*

| Technique | Represents a text as | Where it fails |
|---|---|---|
| [N-grams](/pre-transformer-techniques/n-grams) | Counts of short word sequences | Anything longer than a few words |
| [Bag of words, TF-IDF](/pre-transformer-techniques/tf-idf) | Which words appear, and how telling they are | Word order and synonyms |
| [Naive Bayes](/pre-transformer-techniques/naive-bayes) | Word probabilities for each category | Words that depend on each other |
| [CNN](/pre-transformer-techniques/cnn) | Local patterns found by filters | Distant relations |
| [RNN](/pre-transformer-techniques/rnn) | A state updated word by word | Long memory; cannot run in parallel |
| [LSTM, GRU](/pre-transformer-techniques/lstm) | A state with gates | Still one word at a time |
| [Seq2seq](/pre-transformer-techniques/seq2seq) | One vector for the whole sentence | Long sentences |

For the people and dates behind these ideas, see the [history chapter](/history).

## Three problems that kept returning

- **Context.** How far back can the model look?
- **Similarity.** Does it know that *film* and *movie* are related?
- **Speed.** Can the hardware work on many words at once?

The [Transformer](/transformer) was the first design to handle all three well.

:::tip When the old tools are still the right ones
A linear classifier on TF-IDF features trains in seconds on an ordinary laptop, runs for almost nothing, and lets you see which words drove each decision. Try it before a large model. Sometimes it is enough, and it always gives you a baseline to beat.
:::

:::quiz
Which problem is shared by RNNs and LSTMs, however well they remember?
- [ ] They cannot represent similar words
- [x] They must process words one after another
- [ ] They need labelled grammar trees
> Each state depends on the previous one, so the steps cannot run at the same time.
:::
