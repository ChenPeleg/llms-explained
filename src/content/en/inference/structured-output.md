Programs that use a language model often need an exact format: valid JSON, one of three labels, a date. Asking politely works *most* of the time. **Constrained decoding** makes it work *every* time.

## Forbid what does not fit

At each step we know what has been written so far. So a set of rules can tell which tokens are allowed next. All others get a score of minus infinity, and after softmax their probability is exactly zero.

$$
z_t \leftarrow -\infty \quad \text{for every token } t \text{ that would break the format}
$$

The model still chooses, but only among valid continuations.

:::widget ConstrainedDecoding

## Where do the rules come from?

A format such as "an object with a name and a whole-number age" can be translated into a small machine with states. Each state knows which characters may follow. For nested formats such as JSON, a *grammar* does the same job. The lists of permitted tokens can be prepared in advance, so the check adds very little time.

## What it does not guarantee

:::warning Valid is not the same as correct
The rules guarantee the *form*. The age will be a whole number, but it may be the wrong one. Check the contents separately.
:::

It can also harm quality when the format gives the model no room. If it has to output the answer immediately, it cannot think first. A simple remedy is a field such as "reasoning" *before* the field with the answer, because tokens are written in order.

:::quiz
Why does the field for reasoning belong before the field for the answer?
- [ ] JSON requires alphabetical order
- [x] The model writes from left to right, so later tokens can build on earlier ones
- [ ] It makes the output shorter
> If the answer comes first, the reasoning can only justify it afterwards.
:::

## Read the originals

- Willard & Louf (2023), [Efficient Guided Generation for Large Language Models](https://arxiv.org/abs/2307.09702)
- Dong and colleagues (2024), [XGrammar](https://arxiv.org/abs/2411.15100)
