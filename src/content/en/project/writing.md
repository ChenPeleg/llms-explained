The model can guess the next character. Writing is nothing more than doing that again and again.

## The code

```python
@torch.no_grad()
def generate(prompt, length, temperature=0.8):
    ids = torch.tensor([encode(prompt)])
    for _ in range(length):
        logits, _ = model(ids[:, -block_size:])
        probabilities = F.softmax(logits[:, -1] / temperature, dim=-1)
        next_id = torch.multinomial(probabilities, num_samples=1)
        ids = torch.cat([ids, next_id], dim=1)
    return decode(ids[0].tolist())
```

:::steps
### Look back
The model gets at most the last 64 characters. It cannot take in more.
### Only the last position
It calculates scores for every position. For writing, only the last one counts.
### Temperature
[Dividing by the temperature](/inference/temperature) makes the choice bolder or more careful.
### Draw
`multinomial` picks at random, in proportion to the probabilities.
### Append
The new character becomes part of the text, and it starts again from the beginning.
:::

## From noise to Shakespeare

This is what the finished model wrote when it was given `ROMEO:`

```
ROMEO:
Is prisoner seems him elextrable the prince,
And latter were her made tyrannown.

Servant:
What thou have you so say thou notherst,
But nace hath bleeding before the from time.
Have a strop not home in thy dover.
```

It is not sense, but look at what the model discovered from single characters alone: names in capital letters followed by a colon, a new line for each speaker, lines of about the right length, and mostly real English words. Nobody told it that words exist.

:::note Slow on purpose
For each new character, this code calculates the whole context again. Real systems keep the results of earlier characters in a [KV cache](/attention/kv-cache).
:::

:::tip Your own text
Put any text file in place of `input.txt`: a novel, song lyrics, recipes, Hebrew or English. It should have at least several hundred thousand characters. If you publish what comes out, remember that small models may repeat parts of their training text word for word.
:::

:::quiz
Why does the code use only logits[:, -1]?
- [ ] The other positions contain errors
- [x] Only the last position predicts a character that does not exist yet
- [ ] To make the text more varied
> The other positions predict characters we already know. In training they are useful, in writing they are not.
:::
