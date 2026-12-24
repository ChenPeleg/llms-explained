A large model does not fit on one GPU, and even if it did, training would take centuries. So the work is divided among thousands of them. The question is *how* to divide it.

## How much memory does it take?

Training stores more than the weights: gradients, two numbers per parameter for [Adam](/training/optimizers), and intermediate results.

:::widget TrainingMemory

## Ways to divide the work

:::steps
### Data parallelism
Every GPU has a full copy of the model and reads *different* texts. After each step, they average their gradients. Simple and efficient, as long as the model fits on one GPU.
### Tensor parallelism
Each matrix is split, and every GPU computes a slice. The GPUs must talk to each other constantly, so this is used within a single machine with very fast links.
### Pipeline parallelism
GPU 1 holds the first layers, GPU 2 the next ones, and so on, like an assembly line. Small portions of the batch follow one another to keep everyone busy.
### Sharding the state (ZeRO, FSDP)
As in data parallelism, but gradients, optimizer state and weights are *divided* among the GPUs and gathered only when needed.
:::

Large runs combine several of these. For mixture-of-experts models there is also *expert parallelism*, which places different experts on different GPUs.

## Communication is the bottleneck

A GPU that waits is wasted money. Networks between the machines, clever ordering, and overlapping calculation with communication decide how much of the theoretical power is really used. Reaching 40% to 50% in a very large run is considered good.

## A rough estimate of time

Training cost is about 6 floating-point operations per parameter and token:

$$
\text{FLOPs} \approx 6 \times \text{parameters} \times \text{tokens}
$$

Example: 7 billion parameters and 2 trillion tokens need $6 \cdot 7 \cdot 10^9 \cdot 2 \cdot 10^{12} = 8.4 \cdot 10^{22}$ operations. A GPU that really delivers $4 \cdot 10^{14}$ per second would need over 6 years. With 1,000 of them it takes about two and a half days.

:::quiz
A model fits comfortably on a single GPU, and you have eight. What is the simplest way to speed up training?
- [x] Data parallelism
- [ ] Pipeline parallelism
- [ ] Tensor parallelism
> Give each GPU a full copy and different data. The other methods are for models that do not fit.
:::

## Read the originals

- Shoeybi and colleagues (2019), [Megatron-LM](https://arxiv.org/abs/1909.08053)
- Rajbhandari and colleagues (2019), [ZeRO](https://arxiv.org/abs/1910.02054)
- Huang and colleagues (2018), [GPipe](https://arxiv.org/abs/1811.06965)
