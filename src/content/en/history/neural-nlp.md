This is where the two stories meet. Between 2003 and 2016, neural networks took over language processing one task at a time.

## 2003: predicting words with a network

Yoshua Bengio and colleagues trained a neural network to predict the next word. Each word was first turned into a short list of numbers, a *vector*, and those vectors were learned together with everything else. Because similar words ended up with similar vectors, what the model learned about "cat" also helped with "kitten". The sparsity wall had a crack in it.

It was also slow to train, and ahead of its time.

## 2013: Word2Vec

Tomas Mikolov and colleagues at Google stripped the idea down until it could process billions of words. The resulting vectors captured surprising regularities, such as this well-known example:

$$
\text{king} - \text{man} + \text{woman} \approx \text{queen}
$$

Soon almost every language system started from pre-trained word vectors. You can play with them in the [Word2Vec](/embeddings/word2vec) section.

## 2014: a sentence in, a sentence out

Word vectors describe single words. The **sequence-to-sequence** model handled whole sentences: one LSTM read the source sentence into a vector, and another LSTM wrote the translation from that vector.

There was an obvious weakness. The entire sentence, long or short, had to squeeze through one fixed-size vector.

## 2014: attention

Dzmitry Bahdanau, Kyunghyun Cho and Yoshua Bengio removed the bottleneck. Their model kept a vector for *every* source word, and at each step of the translation it computed which of them to look at.

:::key The idea that changed everything
Do not force the model to remember everything in one place. Let it **look back** and decide, for each word it writes, what is relevant right now.
:::

Attention began as an add-on to recurrent networks. In 2016 Google Translate began switching from its statistical system to a neural one, built from deep LSTMs with attention.

## What still hurt

Recurrent networks read one word after another. Step 100 cannot begin before step 99 is done, so the parallel power of GPUs is mostly wasted, and information from the start of a long text still fades on the way.

So researchers asked a bold question. If attention works this well, do we need the recurrence at all?

:::quiz
What problem did attention solve in sequence-to-sequence translation?
- [ ] Words had no vectors
- [x] The whole source sentence had to fit in one fixed-size vector
- [ ] The models could not be trained on GPUs
> With attention the decoder can consult every source word directly instead of relying on a single summary.
:::

## Read the originals

- Bengio and colleagues (2003), *A Neural Probabilistic Language Model*
- Mikolov and colleagues (2013), [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781)
- Sutskever, Vinyals & Le (2014), [Sequence to Sequence Learning with Neural Networks](https://arxiv.org/abs/1409.3215)
- Bahdanau, Cho & Bengio (2014), [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473)
- Wu and colleagues (2016), [Google's Neural Machine Translation System](https://arxiv.org/abs/1609.08144)
