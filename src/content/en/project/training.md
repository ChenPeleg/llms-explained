The model exists, but its numbers are random. Now it practises.

## Four lines that do all the work

```python
optimizer = torch.optim.AdamW(model.parameters(), lr=learning_rate)
for step in range(steps + 1):
    if step % 500 == 0:
        loss = estimate_loss()
        print(f"{step:5d}  train {loss['train']:.2f}  val {loss['val']:.2f}")
    _, loss = model(*get_batch("train"))
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()
```

The last four lines are the [training loop](/training): predict and measure, delete the old gradients, work out [who is to blame](/training/backpropagation), improve. `AdamW` is the [optimizer](/training/optimizers).

## Measure honestly

A single batch is a matter of luck. So every 500 steps we take the average of 50 batches, from the training text and from the text the model has never seen:

```python
@torch.no_grad()
def estimate_loss():
    model.eval()
    result = {}
    for split in ("train", "val"):
        losses = [model(*get_batch(split))[1].item() for _ in range(50)]
        result[split] = sum(losses) / len(losses)
    model.train()
    return result
```

`no_grad` tells PyTorch that nothing is to be learned here. That saves time and memory.

## What really happened

| Step | Training loss | Validation loss |
|---|---|---|
| 0 | 4.33 | 4.32 |
| 500 | 1.91 | 2.00 |
| 1000 | 1.66 | 1.83 |
| 1500 | 1.56 | 1.75 |
| 2000 | 1.47 | 1.68 |
| 2500 | 1.44 | 1.66 |
| 3000 | 1.41 | 1.62 |

Three things can be read from this table:

- **The start.** Pure guessing among 65 characters gives a loss of $\ln 65 \approx 4.17$. The untrained model is slightly worse than that, because its random numbers already prefer some characters for no reason.
- **The curve.** Most of the progress comes in the first 500 steps. After that, every improvement costs more.
- **The gap.** On unknown text the model is somewhat worse. That is normal. It becomes a problem when the validation loss starts to *rise* while the training loss keeps falling.

:::warning If the loss does not fall
Check these first: Are `x` and `y` shifted by exactly one? Is the learning rate far too large? Do you call `zero_grad`? A good test: train on one single batch. If the model cannot learn even that by heart, there is a mistake in the code.
:::

:::quiz
After 3000 steps the training loss is 1.41 and the validation loss 1.62. What does that mean?
- [ ] The model is broken
- [x] It has learned something general, and also a little that only applies to the training text
- [ ] It has learned everything by heart
> If it had only memorised, the validation loss would be far higher and rising.
:::
