Why do companies spend enormous sums on ever larger models? Because in 2020 it turned out that the gain can be *predicted*. Ten times more computation yields a certain improvement, and the next ten times yields another. This regularity is called a **scaling law**.

## Three things to scale

- **Parameters** $N$: how large the model is.
- **Data** $D$: how many tokens it reads.
- **Compute** $C$: how many calculations training takes. It follows from the other two: $C \approx 6ND$.

A budget is a budget of compute. The central question of this chapter is how to spend it: on a larger model, or on more text?

:::widget ScalingExplorer

:::key The main idea
Quality improves smoothly and predictably with scale, but always more slowly. Each further step costs a *multiple* of the previous one.
:::

## A short history

- **2020:** Jared Kaplan and colleagues at OpenAI measure the first [power laws](/scaling/power-laws) for language models. GPT-3 follows a few months later.
- **2022:** DeepMind corrects the recipe. Its [Chinchilla](/scaling/chinchilla) model shows that the large models of the time had read far too little.
- **Since 2023:** Many models read [far more than Chinchilla recommends](/scaling/smaller-and-longer), because a small model is cheaper to *use*.
- **Since 2024:** Another axis draws attention: [thinking longer](/scaling/test-time) while answering.

## In this chapter

Start with [power laws](/scaling/power-laws) and [how compute is counted](/scaling/compute). Then come the recipes, the disputed question of [emergent abilities](/scaling/emergent-abilities), and the [limits of the data](/scaling/running-out-of-data).

:::quiz
What do scaling laws predict?
- [ ] Which new abilities a model will have
- [x] How the average prediction error falls with size, data and compute
- [ ] When artificial general intelligence will arrive
> They describe the loss. What a lower loss means for a particular task is a different and harder question.
:::
