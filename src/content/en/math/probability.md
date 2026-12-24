A **probability** is a number between 0 and 1 that says how strongly we expect something. 0 means never, 1 means always, and 0.25 means about one time in four.

## A distribution

List all possible outcomes with their probabilities, and you have a **distribution**. Two rules apply: no number is negative, and together they add up to 1.

A language model returns exactly this: a distribution over all tokens. After "The cat sat on the", *mat* might get 0.3, *floor* 0.15, and so on for the entire vocabulary.

## Chance has order

A single draw is unpredictable. But a thousand draws come very close to the probabilities. This is the *law of large numbers*.

:::widget SamplingBars

## Given what we know

Probabilities change when we learn something. The probability of rain is one thing; the probability of rain *given that* the street is wet is another. This is written with a vertical bar:

$$
P(\text{rain} \mid \text{wet street})
$$

Everything a language model does is of this kind: $P(\text{next token} \mid \text{everything before})$.

## A whole sentence

For a sequence, multiply the probabilities one after another:

$$
P(\text{the cat sat}) = P(\text{the}) \cdot P(\text{cat} \mid \text{the}) \cdot P(\text{sat} \mid \text{the cat})
$$

This is the **chain rule of probability**. It is the reason why a model that can predict only the *next* token can assign a probability to entire texts. And it shows why such numbers quickly become tiny, which leads to [logarithms](/math/logarithms).

## The average

The **expected value** is the average after very many draws. Multiply each value by its probability and add up. For a die: $(1 + 2 + 3 + 4 + 5 + 6) / 6 = 3.5$.

:::quiz
A model says: $P(\text{a}) = 0.5$ and $P(\text{dog} \mid \text{a}) = 0.2$. How probable is "a dog"?
- [ ] 0.7
- [x] 0.1
- [ ] 0.3
> $0.5 \cdot 0.2 = 0.1$. Probabilities in a sequence are multiplied, not added.
:::
