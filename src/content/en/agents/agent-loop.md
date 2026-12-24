"Find a train to Haifa on Friday before ten, and add it to my calendar." No single answer solves this. It needs searching, comparing, asking and acting. A model that works in such a loop is called an **agent**.

## Think, act, observe

:::steps
### Think
What do I know, what is missing, what is the next sensible step?
### Act
Call a [tool](/agents/tools).
### Observe
Read the result. If the goal is reached, finish. Otherwise start again.
:::

This pattern became known in 2022 under the name *ReAct*, for reasoning and acting. It is simple, but powerful: the model can react to surprises, instead of following a plan made in advance.

:::widget KeyHunt

## The arithmetic of many steps

If each step succeeds with a probability of $p$, and nothing gets corrected, then for $n$ steps:

$$
P(\text{all correct}) = p^{\,n}
$$

:::widget StepReliability

With 95% per step, only 36% of tasks with twenty steps succeed. That is why **noticing and correcting errors** is more important than each individual step being perfect. Good agents check their work: run the tests, look at the page again, count once more.

## When is an agent the right choice?

- **A fixed sequence** is known? Then program it. That is cheaper and more reliable.
- **The path depends on what is found?** Then an agent is worthwhile.
- **Errors are expensive** and hard to notice? Then plan for a person to approve.

:::warning Set limits
An agent can go round in circles or grow expensive. Every loop needs a maximum number of steps, a budget and a clear stop.
:::

:::quiz
An agent makes a mistake in 5% of steps. What helps the most with long tasks?
- [ ] A longer introduction
- [x] Checking after each step and repeating if necessary
- [ ] A higher temperature
> If a check catches most mistakes, the rate per step falls sharply, and this effect multiplies over all steps.
:::

## Read the originals

- Yao and colleagues (2022), [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)
