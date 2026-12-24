A **decoder** writes. It predicts the next token from the ones before it, adds that token to the text, and repeats. Almost every chat model you have used is a decoder.

## What makes it a decoder

The [causal mask](/attention/causal-mask): each position sees only itself and what came before. This restriction is exactly what allows it to be trained on ordinary text, with every token serving as a small prediction exercise.

## The loop

:::steps
### Start with a prompt
"The capital of France is"
### Predict
The model outputs a probability for every token in its vocabulary. " Paris" gets most of it.
### Choose
Pick a token, by taking the most likely one or by [sampling](/inference).
### Append and repeat
"The capital of France is Paris" becomes the new input. Continue until a special end token appears or a length limit is reached.
:::

This is called *autoregressive* generation: each output becomes part of the next input. It also means that an early mistake stays in the text, and the model must continue from it.

## How a chat model is "just" a decoder

A conversation is flattened into one long text, with special markers for who is speaking:

```text
<|user|> What is the capital of France? <|end|>
<|assistant|>
```

The model continues the text, and the natural continuation is an answer. The exact markers differ between models. Learning to continue in a helpful way comes from [fine-tuning](/finetuning).

## Why decoders took over

- **One objective for everything.** Translation, summarising, coding and conversation can all be phrased as "continue this text".
- **Simple to scale.** One stack, one loss, and raw text as training data.
- **In-context learning.** Examples in the prompt can stand in for training on a task.

:::note The original decoder had three parts
In the 2017 Transformer, each decoder block also had a [cross-attention](/attention/cross-attention) layer that consulted the encoder. GPT-style models have no encoder, so that layer is gone.
:::

:::quiz
What does "autoregressive" mean?
- [ ] The model corrects its own mistakes
- [x] Every generated token becomes part of the input for the next one
- [ ] All output tokens are generated at the same time
> This is why generation is sequential, even though reading the prompt is parallel.
:::
