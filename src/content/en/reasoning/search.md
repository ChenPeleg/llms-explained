Whoever is lost in a maze goes back to the last junction and tries the other path. A chain of thought knows only one direction: forwards. What if a model could try several paths and give up the bad ones?

## A game with four numbers

In the *Game of 24*, you must use four numbers once each, with plus, minus, times and divided by, to reach 24. For 4, 9, 10 and 13, for example: $(10 - 4) \cdot (13 - 9) = 24$. The first step decides a lot, and only at the end does it become clear whether it was good.

:::widget Game24

## Tree of thoughts

In 2023, researchers let GPT-4 play this game. With an ordinary chain of thought, it solved 4% of the problems. With **Tree of Thoughts** it was 74%:

:::steps
### Propose
From the current position, the model suggests several next steps.
### Assess
It judges each position itself: "certain", "possible" or "impossible".
### Continue or return
The best ones are pursued, and the hopeless ones dropped.
:::

## The price and the limit

- Every branch costs calculation. Thousands of model calls for one puzzle are not unusual.
- The search is only as good as the **assessment**. If the model throws away the right path at the beginning, no search will bring it back.
- Many tasks cannot be divided neatly into positions. What is the "next move" when writing a letter?

## Search inside a single chain

Today's reasoning models usually do without an external tree. They have learned to search *in the text itself*: "Wait, that is not right. Let me try it differently." The junction and the return are simply further sentences. How do they learn that? By [reinforcement learning](/reasoning/learning-to-reason).

:::quiz
What does a search need above all in order to be better than trying at random?
- [ ] A larger vocabulary
- [x] A good assessment of which intermediate positions are promising
- [ ] Short answers
> Without assessment, one does not know which branches to cut off, and has to look at everything.
:::

## Read the originals

- Yao and colleagues (2023), [Tree of Thoughts](https://arxiv.org/abs/2305.10601)
