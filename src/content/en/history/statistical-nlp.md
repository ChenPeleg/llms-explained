Around 1990 the field turned upside down. Instead of asking linguists for rules, researchers asked large collections of text a much simpler question: *what usually comes next?*

## Shannon's guessing game

The idea was old. In 1948, in the paper that founded information theory, Claude Shannon treated English as a random process. He generated text by choosing each letter or word according to how often it follows the previous ones. With more context, the output looked more and more like English. He later measured how predictable English is by asking people to guess the next letter of a text.

That is exactly the task on which today's language models are trained.

## Counting instead of understanding

An **n-gram model** estimates the probability of a word from the few words before it, by counting:

$$
P(\text{coffee} \mid \text{cup of}) = \frac{\text{count}(\text{cup of coffee})}{\text{count}(\text{cup of})}
$$

It knows no grammar and no meaning. Yet at IBM, Frederick Jelinek's speech recognition group found that such models beat handwritten linguistic knowledge. A remark widely attributed to him, in several versions, is: "Every time I fire a linguist, the performance of the speech recognizer goes up."

## Translation without rules

Around 1990 the same IBM group applied statistics to translation. They used the proceedings of the Canadian parliament, published in English and French, and let the computer work out which words tend to translate which. When Google Translate launched in 2006 it was a statistical system too, trained on huge amounts of parallel text.

## The toolbox of the era

| Method | Typical use |
|---|---|
| N-grams with smoothing | Speech recognition, spelling, translation |
| Hidden Markov models | Tagging words as nouns, verbs and so on |
| TF-IDF | Search: which words characterise a document |
| Naive Bayes, logistic regression, SVMs | Spam filters, sentiment, topic classification |

This period also gave the field its habits: shared datasets, held-out tests and measured progress. Annotated collections such as the Penn Treebank made fair comparisons possible.

## The wall

Counting has a basic flaw: most word sequences never appear, even in an enormous corpus. This is the *sparsity* problem. Worse, to a counting model "cat" and "kitten" are as unrelated as "cat" and "carburettor". What it learns about one tells it nothing about the other.

The missing piece was a way to represent words so that similar words look similar.

:::quiz
An n-gram model has seen "the cat slept" many times but never "the kitten slept". What is its main problem?
- [ ] It confuses the grammar of the two sentences
- [x] It treats the words as unrelated symbols, so knowledge about "cat" does not carry over
- [ ] It has too many parameters to train
> Smoothing can give the unseen phrase a small probability, but the model has no notion that a kitten is like a cat.
:::

## Read the originals

- Shannon (1948), *A Mathematical Theory of Communication*
- Shannon (1951), *Prediction and Entropy of Printed English*
- Brown and colleagues (1990), *A Statistical Approach to Machine Translation*
