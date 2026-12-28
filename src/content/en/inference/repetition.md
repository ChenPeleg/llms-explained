Language models are good at noticing patterns, including their own. Once a phrase has appeared twice, a third time looks likely, and a fourth even more so. The model talks itself into a loop.

## A loop you can watch

A small model learned from a short story. With no penalty it always takes the likeliest word and soon goes in circles.

:::widget RepetitionDemo

## Three kinds of penalty

All of them change the scores *before* the next token is chosen:

- **Repetition penalty:** divide the positive scores of tokens that already appeared by a factor such as 1.1, and multiply negative ones by it.
- **Presence penalty:** subtract a fixed amount once a token has appeared at all. It encourages new topics.
- **Frequency penalty:** subtract an amount for *every* appearance. A word used five times is pushed down five times as much.

$$
z_t \leftarrow z_t - \alpha_{\text{presence}} \cdot [\,n_t > 0\,] - \alpha_{\text{frequency}} \cdot n_t
$$

Here $n_t$ is how often token $t$ has appeared so far.

## Handle with care

Some repetition is *necessary*. Words like "the" return in every sentence. A program uses the same variable name again and again, and JSON needs its quotation marks. A strong penalty forces the model to avoid them and ruins the text.

That is why it is best to begin with sampling, meaning some temperature and top-p, which breaks most loops on its own. Larger and better trained models rarely need penalties at all.

## The penalties in numbers

Three words are up for choice. We use a presence penalty of 0.4 and a frequency penalty of 0.3:

| Word | Appeared | Score before | Score after |
|---|---|---|---|
| moon | twice | 3.0 | $3.0 - 0.4 - 2 \cdot 0.3 = 2.0$ |
| dog | never | 2.5 | 2.5 |
| roof | once | 2.0 | $2.0 - 0.4 - 0.3 = 1.3$ |

Before, "moon" would have won for the third time. Now "dog" leads. But the penalty does not know *why* a word was repeated. If the story really was about the moon, it has just made the text worse.

:::quiz
You generate code and get strange variable names that keep changing. What might be the cause?
- [ ] The temperature is 0
- [x] The repetition or frequency penalty is too high
- [ ] The context is too short
> Code must repeat names. A penalty punishes exactly that.
:::

## Read the originals

- Keskar and colleagues (2019), [CTRL](https://arxiv.org/abs/1909.05858): repetition penalty
- Welleck and colleagues (2019), [Neural Text Generation with Unlikelihood Training](https://arxiv.org/abs/1908.04319)
