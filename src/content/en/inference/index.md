Training is over and the parameters are frozen. Now someone types a question. Turning the model's numbers into an answer is called **inference**, and it holds more decisions than one might think.

## One token at a time

The model never writes a whole sentence at once. It runs the same loop again and again:

:::steps
### Read
Feed in everything so far: the prompt and the answer up to now.
### Score
The model returns one score, a *logit*, for every token in the vocabulary.
### Choose
Turn the scores into probabilities and pick one token.
### Append and repeat
Add the token to the text and start over, until a [stop signal](/inference/stopping) appears.
:::

Only the third step is up to us. The model provides a distribution, and *we* decide how to choose from it. The same model can be dry or imaginative depending on this choice.

## You are the decoder

A tiny model has learned from a short story which words follow which. Choose the next word yourself, or let chance decide according to the probabilities.

:::widget YouAreTheDecoder

:::key The model does not choose
It produces probabilities. Choosing is a separate step, with its own settings, and it happens outside the network.
:::

## In this chapter

- **Choosing a token:** [greedy decoding](/inference/greedy), [temperature](/inference/temperature), and [top-k and top-p](/inference/top-k-top-p).
- **Beyond single tokens:** [beam search](/inference/beam-search) and [penalties against repetition](/inference/repetition).
- **Controlling the output:** [knowing when to stop](/inference/stopping) and [guaranteed formats such as JSON](/inference/structured-output).
- **Speed:** [where the time goes](/inference/latency) and [speculative decoding](/inference/speculative-decoding).

:::quiz
You ask the same question twice and get two different answers. What is the most likely reason?
- [ ] The model learned something in between
- [x] The tokens were drawn at random from the probabilities
- [ ] The parameters changed
> The frozen network gives nearly the same distribution both times. The draw is what differs.
:::
