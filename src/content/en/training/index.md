A new model is a pile of random numbers. It writes nonsense. **Training** changes those numbers, a tiny bit at a time, until the text it predicts looks like text people write. The architecture is only the instrument. Training is where it learns to play.

## Watch a model learn

This is a real neural network, trained in your browser on a short story. It has only one trick: looking at the current letter and guessing the next. Press start and follow the loss and the text it writes.

:::widget TinyTrainer

You see the same thing that happens in a data centre for months: the loss falls quickly at first, then slowly, and the output gets better step by step. This model stops improving early, because one letter of context simply does not contain more information.

## The loop

:::steps
### Take a batch
A few pieces of text from the training data.
### Predict
Run the model forward. It gives a probability for each possible next token, at every position.
### Measure
Compare with the tokens that really came next. The result is one number, the [loss](/training/loss).
### Assign blame
[Backpropagation](/training/backpropagation) works out, for every parameter, whether raising it would raise or lower the loss.
### Adjust
The [optimizer](/training/optimizers) moves every parameter a little in the right direction.
### Repeat
Up to millions of times.
:::

## The scale

| Model | Parameters | Training tokens |
|---|---|---|
| GPT-2 XL (2019) | 1.5 billion | 40 GB of text |
| GPT-3 (2020) | 175 billion | 300 billion |
| Llama 2 70B (2023) | 70 billion | 2 trillion |
| Llama 3.1 405B (2024) | 405 billion | about 15 trillion |

:::note Two phases
This chapter covers *pre-training*, which teaches a model language and knowledge from raw text. Turning it into a helpful assistant is a second, much shorter phase: [fine-tuning](/finetuning).
:::

:::quiz
Who labels the correct answers for pre-training a language model?
- [ ] Teams of human annotators
- [x] Nobody: the next token in the text is the answer
- [ ] A larger model
> The text provides its own answers. That is why training can use trillions of tokens.
:::
