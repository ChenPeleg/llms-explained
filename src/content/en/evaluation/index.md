"Our new model is better." Better at what? Measured how? And by whom? Testing a language model is surprisingly difficult, because there is rarely only *one* right answer.

## Four ways to measure

| Way | Question | Weakness |
|---|---|---|
| [Perplexity](/evaluation/perplexity) | How surprised is the model by real text? | Says little about usefulness |
| [Benchmarks](/evaluation/benchmarks) | How many test questions does it solve? | May have been in the training data |
| [Human preference](/evaluation/arena) | Which answer do people like better? | Slow, and style impresses |
| [Models as judges](/evaluation/judges) | How does another model rate it? | Has prejudices of its own |

None of them is sufficient alone. Together, they give a useful picture.

## The best model? It depends

Set what is important to you, and watch the ranking change:

:::widget LeaderboardMixer

The models and values are invented, but the effect is real. Whoever chooses the weights chooses the winner.

:::warning Goodhart's law
"When a measure becomes a target, it ceases to be a good measure." As soon as everyone optimises for a certain test, results rise faster than ability.
:::

## Always ask four questions

- **What** exactly was tested, and does it resemble my task?
- **How many** questions were there? With few of them, [chance](/evaluation/chance) decides.
- **Could the model know the answers** from its [training data](/evaluation/contamination)?
- **Who** did the measuring, and what do they gain from it?

:::quiz
Model A beats model B on an average of ten tests. What follows for your task?
- [ ] A is better for it
- [x] Not much, until you have tested it
- [ ] B is unusable
> The average hides which tests were won. [Your own small test](/evaluation/your-own-test) says more.
:::
