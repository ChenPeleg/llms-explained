You understand a machine best when you take a part out and see what happens. Each row below is a separate training of 1000 steps, with only the named change.

## What each part is worth

| Change | Training loss | Validation loss |
|---|---|---|
| Nothing changed | 1.66 | 1.83 |
| One head instead of four | 1.65 | 1.83 |
| One layer instead of four | 1.83 | 1.93 |
| No positions | 1.77 | 1.93 |
| No feed-forward network | 1.91 | 2.01 |
| No attention | 2.47 | 2.50 |
| No residual connections | 3.32 | 3.36 |
| No mask | 0.04 | 0.04 |

## What this shows

- **Without attention** each character sees only itself. The model knows which letter often follows which, and nothing more. Its loss stops at 2.5 and does not get any better.
- **Without residual connections** the model learns almost nothing. The gradient hardly gets through the layers.
- **Without positions** the result is worse, but surprisingly good. The mask gives away a little about the order: the third character sees three characters, the tenth sees ten.
- **One head** is just as good as four here. So small a model on so small a task gains nothing from more. Not every rule for large models can be seen in small ones.

## The best result is the worst

Look at the last row. Without the mask, the loss is almost zero, on unknown text too! Then the model was asked to write:

```
ROMEO:ERE:xOxV:ggggggggggggggggggggggggggggggggggggg
```

It never learned to predict. It learned to *look up* the next character, because without the mask the answer is right there in the input. When writing, there is no answer to copy, and it is lost.

:::warning Too good to be true
If a result is suddenly far better than all the others, look for a leak before you celebrate. The same thing happens on a large scale when [test questions end up in the training data](/evaluation/contamination).
:::

:::note One run each
Every row is a single training run. Differences of 0.01 or 0.02 can be chance. The large ones are not.
:::

## Go on from here

- Let it train longer, with a larger model. With a graphics card, try `n_embd = 384`, `n_layer = 6` and `block_size = 256`. Add [dropout](/training/overfitting) then, or it will memorise.
- Replace the characters by [subwords](/tokenization/bpe).
- Replace the position table by [RoPE](/embeddings/rope).
- Add a [KV cache](/attention/kv-cache) and measure how much faster it writes.

:::quiz
A model without a mask reaches a loss of 0.04. Why is it useless?
- [ ] It has too few parameters
- [x] It copied the answers from its input, and when writing there are none
- [ ] It was trained for too long
> A low loss only counts if the task was fair.
:::
