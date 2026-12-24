A student who memorises last year's exam gets full marks on it, and fails the new one. Models can do the same. They fit the training examples perfectly and miss the pattern behind them. This is **overfitting**.

## See it happen

The points follow a simple curve, with some noise. The model is a polynomial. Raise its degree, which gives it more freedom.

:::widget OverfitDemo

The blue error, on the points it was trained on, only goes down. The orange error, on points it has never seen, first goes down and then up. The best model is at the bottom of the *orange* curve.

## Always keep some data aside

That is why data is split:

- **Training set:** used to adjust the parameters.
- **Validation set:** used to compare settings and to decide when to stop.
- **Test set:** used once, at the very end.

If the training loss falls and the validation loss rises, the model has begun to memorise.

## The usual remedies

- **More data**, the best medicine by far.
- **Weight decay**, which discourages extreme weights.
- **Dropout**: during training, switch off random neurons, for example 10% of them, so that the network cannot depend on any single one.
- **Early stopping**: end when the validation loss stops improving.

## And large language models?

In pre-training, overfitting is a smaller worry than you might expect. The data is so vast that most texts are seen only once or a few times, so there is little chance to memorise them. Many large models use no dropout at all.

Yet memorisation does occur, especially for texts that appear *many times* in the data: famous poems, licences, or copied web pages. That raises questions of privacy and copyright, and it is one reason for removing duplicates.

In [fine-tuning](/finetuning), with small datasets, overfitting is a constant risk.

:::details A surprise: double descent
Classical theory says that too large a model must overfit. In practice, when models grow far beyond the point where they fit the training data perfectly, the test error often goes down *again*. This is called double descent, and it helps explain why huge networks work at all.
:::

:::quiz
Training loss keeps falling while validation loss has been rising for a while. What is happening?
- [ ] The learning rate is too low
- [x] The model is overfitting
- [ ] The validation set is too large
> It is getting better at the examples it knows and worse at new ones.
:::

## Read the originals

- Srivastava and colleagues (2014), [Dropout](https://jmlr.org/papers/v15/srivastava14a.html)
- Nakkiran and colleagues (2019), [Deep Double Descent](https://arxiv.org/abs/1912.02292)
- Carlini and colleagues (2022), [Quantifying Memorization Across Neural Language Models](https://arxiv.org/abs/2202.07646)
