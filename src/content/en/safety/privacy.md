Models are supposed to learn *patterns*. Sometimes they learn *people*: a telephone number, an address, a private message that somehow ended up in the training data.

## Learning by heart

In 2021, Nicholas Carlini and colleagues had GPT-2 write large amounts of text and checked the most suspicious passages. Of 1,800 candidates, 604 were verbatim training text, including names, telephone numbers and email addresses. Some had stood in only *one* document.

A model remembers more when:

- it is larger,
- the text occurs several times (so [removing duplicates](/data/deduplication) helps),
- it is given a longer piece of the original as a beginning.

## Learning without knowing the individual

Is it possible to learn something about a group without finding out anything about one person? Yes, with a trick from surveys. Suppose you ask an embarrassing question. Before answering, each person secretly tosses a coin:

- Heads: answer truthfully.
- Tails: toss again, and say "yes" on heads and "no" on tails, regardless of the truth.

A "yes" now says little about the individual. But the *share* can be calculated:

:::widget RandomizedResponse

This is a simple case of **differential privacy**. The formal promise is that the result is almost the same whether or not *your* data are included. In training, one limits the influence of each example on the gradient and adds noise. The price: the more privacy, the less accuracy.

## In everyday life

:::warning What you type in
Chats may be stored and, depending on the provider and the setting, used for training. Do not enter anything that must not get out: passwords, medical records of others, trade secrets. Check the settings, or use a [local model](/serving/run-it-yourself).
:::

## Forgetting is difficult

If someone demands the deletion of their data, a database simply removes a row. In a model, the information is spread across billions of weights. Research on *machine unlearning* looks for ways, but so far the only certain one is to retrain without the data.

:::quiz
In a survey with the coin trick, 40% say "yes". How many truly mean yes?
- [ ] 40%
- [x] 30%
- [ ] 20%
> A quarter say "yes" by pure chance. The other 15 points come from the half who answered truthfully: $0.15 / 0.5 = 30\%$.
:::

## Read the originals

- Carlini and colleagues (2021), [Extracting Training Data from Large Language Models](https://arxiv.org/abs/2012.07805)
- Carlini and colleagues (2022), [Quantifying Memorization Across Neural Language Models](https://arxiv.org/abs/2202.07646)
- Abadi and colleagues (2016), [Deep Learning with Differential Privacy](https://arxiv.org/abs/1607.00133)
