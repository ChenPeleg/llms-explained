Some well-known mistakes of language models look silly until you see what the model sees. It does not get letters. It gets token numbers.

## How many r's are in "strawberry"?

Written on its own, GPT-4o's vocabulary splits it into `st`, `raw`, `berry`. In the middle of a sentence, ` strawberry` is a *single* token. For the model, it is one number, with no visible letters inside.

A model can learn spelling indirectly, from texts that discuss spelling, and newer models do much better. But they have to *remember* how a token is spelled. They cannot look.

:::tip A workaround
Ask the model to write the word letter by letter first. Then each letter is a token of its own, and counting becomes easy.
:::

## Arithmetic

`127 + 677` is split into `127`, ` +`, ` `, `677`. Long numbers are cut into groups of up to three digits from the *left*: `12345678` becomes `123`, `456`, `78`. We add from the right, in groups that line up. The model gets groups that do not line up when the numbers have different lengths.

Some models avoid this by giving every digit its own token. Llama 1 and 2 did so.

## Glitch tokens

In 2023, Jessica Rumbelow and Matthew Watkins found odd entries in the GPT-2 and GPT-3 vocabulary, such as ` SolidGoldMagikarp`. Asked to repeat it, models answered evasively, with a different word or with nonsense.

The likely explanation: the string, a Reddit username, was frequent in the text used to build the *tokenizer*, but almost absent from the text used to train the *model*. The token existed and its vector was hardly ever trained.

## A trailing space

In a plain completion model, "The answer is" and "The answer is " can behave differently. Normally the space belongs to the *next* token, as in ` Paris`. If you already typed the space, the model must continue with a token that has no space at its start, a situation that was rare in training.

:::warning The lesson
When a model fails at something about *characters*, such as spelling, reversing, counting letters or rhyming, suspect the tokenizer first.
:::

:::quiz
Why does spelling a word out letter by letter help the model count letters?
- [ ] It gives the model more time to rest
- [x] Each letter becomes its own token, so the model can actually see it
- [ ] It switches the model to a different tokenizer
> The tokenizer is the same. Separated letters simply cannot be merged into one token.
:::

## Read the originals

- Rumbelow & Watkins (2023), [SolidGoldMagikarp (plus, prompt generation)](https://www.lesswrong.com/posts/aPeJE8bSo6rAFoLqg/solidgoldmagikarp-plus-prompt-generation)
- Singh & Strouse (2024), [Tokenization Counts: the Impact of Tokenization on Arithmetic in Frontier LLMs](https://arxiv.org/abs/2402.14903)
