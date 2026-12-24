Full fine-tuning adjusts every parameter. For a model with 70 billion of them, that means [over a terabyte of memory](/training/distributed-training) and a complete new copy of the model for each task. **LoRA**, *Low-Rank Adaptation*, gets by with a tiny fraction.

## Write down only the change

Keep the original matrix $W$ frozen, and learn a correction next to it:

$$
W' = W + B A
$$

The trick lies in the shapes. If $W$ has the size $4096 \times 4096$, then $B$ is $4096 \times r$ and $A$ is $r \times 4096$, with a small **rank** $r$, such as 8 or 16. The product has the full size, but is described by very few numbers.

| Matrix | Numbers |
|---|---|
| $W$ | $4096 \times 4096 = 16{,}777{,}216$ |
| $A$ and $B$ with $r = 8$ | $2 \times 4096 \times 8 = 65{,}536$ |

That is 0.4%.

## Can so few numbers be enough?

Only if the change has a simple structure. Here a pattern is rebuilt from a few row and column profiles. Raise the rank and watch the details appear.

:::widget LowRankExplorer

For fine-tuning, experience shows that a simple change is usually enough. The model does not have to learn a language anew, just nudge its behaviour in a certain direction.

## Practical advantages

- **Little memory.** Gradients and optimizer state are needed only for $A$ and $B$.
- **Tiny files.** An adapter often takes only tens of megabytes. One base model can carry hundreds of them, one for each customer or task.
- **No loss of speed.** After training, $BA$ can be added into $W$ once and for all.
- **A gentle start.** $B$ begins at zero, so at first the model behaves exactly as before.

## QLoRA: even smaller

Tim Dettmers and colleagues additionally stored the frozen weights in only 4 bits. That allowed them to fine-tune a model with 65 billion parameters on a *single* GPU with 48 GB of memory.

:::quiz
A layer has $1000 \times 1000$ weights. How many numbers does LoRA train with rank 4?
- [ ] 4,000
- [x] 8,000
- [ ] 1,000,000
> $B$ has $1000 \times 4$ and $A$ has $4 \times 1000$ numbers, 8,000 in total.
:::

## Read the originals

- Hu and colleagues (2021), [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685)
- Dettmers and colleagues (2023), [QLoRA](https://arxiv.org/abs/2305.14314)
