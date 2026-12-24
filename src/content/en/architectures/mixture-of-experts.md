Suppose a question about cooking comes in. Does the part of the model that knows about tax law have to calculate as well? In an ordinary model, yes: every token passes through every parameter. A **mixture of experts** (MoE) ends this waste.

## A receptionist and many specialists

The [feed-forward network](/transformer/feed-forward) in a block is replaced by many smaller ones, the *experts*. In front of them sits a **router**, a small matrix that rates for each token which experts suit it. Only the best few are activated.

$$
y = \sum_{i \in \text{top-}k} p_i \cdot \text{Expert}_i(x) \qquad\qquad p = \text{softmax}(W_r \, x)
$$

:::widget MoeRouter

:::warning Not experts in the human sense
The experts do not divide up into "cooking" and "tax law". When researchers look closely, they usually find rather mundane specialisations: punctuation, numbers, verbs, certain languages. The division arises during training by itself.
:::

## Large, but fast

So there are two sizes: *all* parameters (these must fit in memory) and the *active* ones (these determine the calculation).

| Model | All | Active | Experts per layer |
|---|---|---|---|
| Mixtral 8x7B (2023) | 47 billion | 13 billion | 8, of which 2 active |
| DeepSeek-V3 (2024) | 671 billion | 37 billion | 256, of which 8 active, plus 1 for everyone |

DeepSeek-V3 has the knowledge storage of a huge model and calculates like a medium-sized one.

## The difficulty: balance

If the router happens to prefer one expert at the beginning, that one learns more, becomes better and is chosen even more often. In the end, one does everything and the others lie idle. There are several remedies:

- **An additional loss** that rewards an even distribution.
- **An adjustable bias** per expert that is raised when it has too little to do. DeepSeek-V3 does it this way.
- **A shared expert** that sees every token and takes over the general things, so that the others can specialise.

## The price

- All experts must be kept in memory, even if few are calculating.
- They are spread across many GPUs, and tokens have to be sent back and forth.
- For home use, an MoE needs much memory, but is surprisingly fast.

:::quiz
A model has 100 billion parameters, of which 10 billion are active per token. What does it need?
- [x] Memory for 100 billion, computing time for 10 billion
- [ ] Memory for 10 billion, computing time for 100 billion
- [ ] Both for 100 billion
> Every expert may be called at any time, so all must be loaded. But only the chosen ones calculate.
:::

## Read the originals

- Shazeer and colleagues (2017), [Outrageously Large Neural Networks](https://arxiv.org/abs/1701.06538)
- Fedus, Zoph & Shazeer (2021), [Switch Transformers](https://arxiv.org/abs/2101.03961)
- Jiang and colleagues (2024), [Mixtral of Experts](https://arxiv.org/abs/2401.04088)
- DeepSeek-AI (2024), [DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437)
