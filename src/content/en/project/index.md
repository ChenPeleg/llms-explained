You have read how a language model works. Now build one. At the end of this chapter you have a complete GPT in about 125 lines of Python: it reads Shakespeare, learns, and writes new scenes.

## First, watch one learn

The small GPT below has everything a big one has: embeddings, attention with several heads, a feed-forward network and Adam. It is only tiny. Its story is about a cat, a dog and the moon.

:::widget GptTrainer

After a few hundred steps, words and then half sentences from the story appear. Much of this is memorised, because the story has only a few hundred characters. The model in this chapter gets over a million.

## What you will build

:::steps
### [Data](/project/data)
Turn a text file into numbers, and cut it into exercises.
### [Attention](/project/attention)
Write the part with which characters look at one another.
### [The model](/project/model)
Put blocks together to form a GPT.
### [Training](/project/training)
Let it guess, measure the error and improve it.
### [Writing](/project/writing)
Produce text, one character at a time.
### [Experiments](/project/experiments)
Take parts out and see what breaks.
:::

## What you need

- A computer with Python and [PyTorch](https://pytorch.org). A graphics card is not necessary.
- The [whole script](https://github.com/ChenPeleg/llms-explained/blob/main/examples/tiny-gpt/gpt.py), if you would rather read than type.
- The [Shakespeare text](https://raw.githubusercontent.com/karpathy/char-rnn/master/data/tinyshakespeare/input.txt), about 1.1 million characters. Save it as `input.txt` next to the script.

```
pip install torch
python gpt.py
```

:::note Everything here was really run
All results in this chapter come from this script, on four ordinary processor cores. The full training took about 3 minutes. Your numbers will differ slightly.
:::

:::details Where the idea comes from
The text and the idea of a tiny GPT for single characters come from Andrej Karpathy, whose [nanoGPT](https://github.com/karpathy/nanoGPT) and [minGPT](https://github.com/karpathy/minGPT) are well worth reading next. The script here was written for this book and is shorter.
:::

:::quiz
What does the tiny model have in common with a large GPT?
- [ ] The number of parameters
- [x] The structure and the way it is trained
- [ ] The training data
> Large models have more layers, wider vectors and vastly more data. The principle is the same.
:::
