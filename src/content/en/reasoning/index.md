What is 17 × 24? Most people need a moment, and perhaps a piece of paper. An ordinary language model answers at once, with the very first word. **Reasoning models** take the time: they write down their thoughts first, sometimes many pages, and only then the answer.

## Why writing helps

For each token, a model does a *fixed* amount of calculation: one pass through all its layers. This is the same for "Hello" and for the answer to a difficult maths problem. If a problem needs more steps than there are layers, it cannot be solved in a single pass.

But every token written is a further pass, and it can build on everything before it. The text becomes a sheet of scrap paper:

:::widget CarryChain

## From a trick to a kind of model

- **2022:** it is discovered that models calculate better if they are asked for [intermediate steps](/reasoning/chain-of-thought).
- **2023:** [verifiers](/reasoning/verifiers) learn to judge individual steps, and models [search](/reasoning/search) through several paths.
- **2024:** OpenAI presents *o1*, a model that was trained by [reinforcement learning](/reasoning/learning-to-reason) to think at length.
- **2025:** DeepSeek publishes *R1* along with its weights and method. Soon almost every provider has a reasoning model.

:::key A new axis
Until then, a better model needed more [training](/scaling). Now there is a second lever: letting the same model [think for longer](/scaling/test-time) on each question.
:::

:::quiz
Why can a model solve harder problems if it writes down intermediate steps?
- [ ] It loads additional weights
- [x] Every token written brings further calculation and stores an intermediate result
- [ ] The user has more patience
> A single pass has a fixed depth. By writing, the model can chain together as many passes as it needs.
:::
