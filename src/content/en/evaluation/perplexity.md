The oldest measure needs no questions and no judges. Give the model a real text and see how well it predicts each word.

## From probabilities to one number

For each word, look up the probability the model gave to the *right* one. Take the average of the negative logarithms, which is the [loss](/training/loss), and then undo the logarithm:

$$
\text{perplexity} = \exp\!\left(-\frac{1}{N} \sum_{i=1}^{N} \ln p_i \right)
$$

The result can be imagined: a perplexity of 8 means that the model is on average as uncertain as if it had to choose among 8 equally likely words. 1 would be perfect prediction.

:::widget PerplexityMeter

One badly missed word is enough to ruin the result. Set a single probability to 1% and watch.

## Strengths

- It needs only text, no annotated answers.
- It is precise. Even small progress in training becomes visible, long before any test shows it.
- [Scaling laws](/scaling/power-laws) are formulated with it.

## Weaknesses

- **Different tokenizers cannot be compared.** Whoever cuts the text into fewer and longer tokens has a harder task at each step. For a fair comparison, one divides by the number of *characters* or bytes instead.
- **It rewards imitation, not truth.** A model that predicts widespread mistakes well gets a good value.
- **After fine-tuning it loses its meaning.** A helpful assistant writes differently from the internet, so its perplexity on web text gets worse, although it has become more useful.

## By hand

A model reads four words and gives the right ones the probabilities 0.5, 0.25, 0.1 and 0.5. Multiply them: 0.00625. Now take the fourth root, because there were four words, and turn it over:

$$
0.00625^{-1/4} \approx 3.6
$$

On average, the model hesitated between three or four words. If it had given the third word only 0.01 instead of 0.1, the result would be 6.3. One surprise in four words almost doubles the perplexity.

:::quiz
A model gives each right word a probability of 1/4. What is its perplexity?
- [ ] 0.25
- [x] 4
- [ ] 16
> It is as uncertain as when choosing among four equally likely words.
:::
