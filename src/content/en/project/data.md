A model calculates with numbers. So the first job is to turn the text into numbers, and then into exercises.

## One number for each character

We use the simplest [tokenizer](/tokenization) there is: every character is a token. The Shakespeare text uses 65 different ones.

```python
text = open("input.txt", encoding="utf-8").read()
chars = sorted(set(text))
stoi = {c: i for i, c in enumerate(chars)}
itos = {i: c for c, i in stoi.items()}
encode = lambda s: [stoi[c] for c in s]
decode = lambda ids: "".join(itos[i] for i in ids)
```

`encode` turns a text into numbers and `decode` turns numbers back into text. A large model would use [subwords](/tokenization/bpe) here. For us, characters have an advantage: the vocabulary is tiny, and so is the model.

## Keep something for the test

```python
data = torch.tensor(encode(text))
n = int(0.9 * len(data))
train_data, val_data = data[:n], data[n:]
```

The model learns from the first 90 percent. The last 10 percent it never gets to see in training. With them we check whether it has really learned something or is only [memorising](/training/overfitting).

## Cut out exercises

:::widget BatchMaker

The answers need no human. They are the same text, moved by one character. And a piece of 64 characters contains 64 exercises: guess the second character from the first, the third from the first two, and so on.

```python
def get_batch(split):
    source = train_data if split == "train" else val_data
    starts = torch.randint(len(source) - block_size, (batch_size,))
    x = torch.stack([source[i : i + block_size] for i in starts])
    y = torch.stack([source[i + 1 : i + block_size + 1] for i in starts])
    return x, y
```

Each call picks 32 random places and returns two tables of 32 × 64 numbers: the questions `x` and the answers `y`.

:::tip Try it
Print `decode(x[0].tolist())` and `decode(y[0].tolist())`. You should see the same line twice, shifted by one character. Checks like this find most mistakes before they cost you an hour of training.
:::

:::quiz
Why is y the same text as x, shifted by one?
- [ ] So that the model sees every text twice
- [x] Because the right answer at every position is the next character
- [ ] To save memory
> At position 5 of y stands the character that follows the first five characters of x. That is what the model must guess.
:::
