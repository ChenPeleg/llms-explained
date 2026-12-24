The task behind GPT, Llama and nearly every chat model sounds almost too simple: *given the text so far, predict the next token.* It is called **causal language modelling**.

## One text, many exercises

A text of $T$ tokens gives $T - 1$ exercises at once. From "The cat sat on the mat":

| The model sees | It should predict |
|---|---|
| The | cat |
| The cat | sat |
| The cat sat | on |
| The cat sat on | the |
| The cat sat on the | mat |

Thanks to the [causal mask](/attention/causal-mask), all of them are computed in one pass. In code, the targets are simply the inputs shifted by one:

```python
inputs  = tokens[:-1]
targets = tokens[1:]
loss = cross_entropy(model(inputs), targets)
```

## Why such a simple task teaches so much

Think about what it takes to predict well:

- "The keys to the cabinet **are**": grammar.
- "The capital of Australia is **Canberra**": facts.
- "17 + 25 = **42**": arithmetic.
- "…and so the detective pointed at the **gardener**": following a whole story.

No one asks for these skills. They are useful for lowering the loss, so the model acquires them as far as its size and data allow.

:::warning Predicting is not the same as knowing the truth
The model learns what text *tends to say*. If a mistake is common in the data, it is a good prediction. This is one root of confident false statements, often called hallucinations.
:::

## Teacher forcing

During training, the model always sees the *real* previous tokens, even if it would have predicted something else. In use, it continues from its own output, mistakes included. This gap is one reason long generated texts can drift.

:::quiz
A training text has 1,000 tokens. How many next-token predictions does it provide?
- [ ] 1
- [x] 999
- [ ] 500
> Every token except the first one serves as a target for the tokens before it.
:::

## Read the originals

- Radford and colleagues (2018), [Improving Language Understanding by Generative Pre-Training](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)
- Radford and colleagues (2019), [Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
