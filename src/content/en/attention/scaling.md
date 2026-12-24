The formula divides the scores by $\sqrt{d_k}$. It looks like a detail, but without it large models train poorly. Here is why.

## Dot products grow with dimension

A dot product adds up $d_k$ terms. If the numbers in the query and key are random with mean 0 and variance 1, each term has variance 1 as well, and the variances add up:

$$
\text{Var}(q \cdot k) = d_k \qquad \Rightarrow \qquad \text{typical size} \approx \sqrt{d_k}
$$

With $d_k = 64$, typical scores are around ±8. With $d_k = 512$, around ±23. Nothing about the text became more certain; there are simply more terms in the sum.

## Softmax overreacts to big numbers

Softmax uses exponentials, so it turns differences into *ratios*. A gap of 1 between two scores means a ratio of 2.7. A gap of 8 means a ratio of nearly 3,000. With large scores, one token takes almost all the weight and the rest get almost nothing.

See it for yourself. The scores below are fixed random draws, multiplied by $\sqrt{d_k}$ exactly as real dot products would be.

:::widget SoftmaxScaling

## Why a winner-takes-all is bad

At the start of training the winner is random, because the weights are random. Worse, when softmax is nearly 0 or 1 it is *flat*: a small change in the score hardly changes the output, so the gradient is close to zero. The model is stuck with an arbitrary choice and barely receives a signal to change it.

Dividing by $\sqrt{d_k}$ brings the variance back to 1, whatever the dimension. The model can still produce sharp attention when it wants to, by learning larger weights. It just no longer starts that way.

:::note The same idea elsewhere
[Temperature](/inference/temperature) in text generation is also a division before softmax. Dividing by a large number flattens the distribution, and dividing by a small one sharpens it.
:::

:::quiz
Without the scaling, what happens as $d_k$ grows?
- [x] Softmax gets close to one-hot and its gradients vanish
- [ ] All the weights become equal
- [ ] The dot products shrink toward zero
> Bigger scores mean sharper softmax. In the flat, saturated region learning nearly stops.
:::
