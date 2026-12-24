So far a sequence has attended to itself. In **cross-attention**, one sequence asks the questions and a *different* one answers.

## One change in the recipe

Only the source of the vectors differs:

| | Queries come from | Keys and values come from |
|---|---|---|
| Self-attention | The sequence itself | The sequence itself |
| Cross-attention | The sequence being written | The sequence being consulted |

$$
Q = X_{\text{output}} W_Q \qquad K = X_{\text{input}} W_K \qquad V = X_{\text{input}} W_V
$$

Everything after that is identical. If the output so far has 5 tokens and the input has 20, the score table is $5 \times 20$ rather than square.

## Example: translation

An encoder reads the French sentence once. While the decoder writes the English one, every decoder layer consults the encoder's output through cross-attention.

:::steps
### Writing "the"
The decoder looks mostly at "le" and at the noun that follows it.
### Writing "black"
French says "chat noir", literally "cat black". The attention jumps ahead to "noir".
### Writing "cat"
Then it jumps back to "chat". Word order is no obstacle, because the model looks wherever it needs to.
:::

This is the original use of attention, from the 2014 translation work described in the [history chapter](/history/neural-nlp).

No causal mask is needed here: the input is complete from the beginning, so there is no future to hide.

## Where you meet it today

- **Translation and summarisation** in encoder–decoder models such as T5 and BART.
- **Speech recognition.** In Whisper, the decoder writes text while consulting encoded audio.
- **Image generation.** In Stable Diffusion, parts of the image consult the words of the prompt.
- **Some vision-language models**, where text tokens consult image features.

:::note Chat models usually don't use it
GPT-style models are decoder-only. The question and the answer sit in one long sequence, so ordinary causal self-attention can already look from the answer back to the question.
:::

:::quiz
While translating, where do the *keys* in cross-attention come from?
- [ ] The words translated so far
- [x] The encoded source sentence
- [ ] The vocabulary
> The text being written asks (queries), and the source sentence answers (keys and values).
:::

## Read the originals

- Vaswani and colleagues (2017), [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- Radford and colleagues (2022), [Robust Speech Recognition via Large-Scale Weak Supervision](https://arxiv.org/abs/2212.04356)
- Rombach and colleagues (2021), [High-Resolution Image Synthesis with Latent Diffusion Models](https://arxiv.org/abs/2112.10752)
