Fine-tuning sounds tempting: your own model, tailored to your task. But it is often not the first tool to reach for.

## Three tools

| Tool | What it changes | Effort |
|---|---|---|
| A better prompt | The instructions for this request | Minutes |
| Retrieval | The facts the model can see | Days |
| Fine-tuning | The behaviour of the model itself | Weeks |

**Prompting** means clear instructions and a few examples. **Retrieval** searches your documents for each question and places what it finds into the prompt.

:::widget FineTuneAdvisor

## Good reasons to fine-tune

- **A fixed style or format** that has to be right every time.
- **Speed and price.** A small fine-tuned model can replace a large general one for a narrow task.
- **A task that is hard to describe** but easy to show with examples.
- **Running it yourself**, for instance because data must not leave the building.

## Bad reasons

- **"It should know our documents."** Fine-tuning teaches facts poorly and unreliably. Retrieval is better, can cite its source, and can be updated at any time.
- **"The first attempt did not work."** Improve the prompt first.
- **"It must never make a mistake again."** Fine-tuning lowers error rates; it does not remove errors.

:::tip Measure first, then train
Before you begin, collect 50 to 100 realistic test cases. Without them, you cannot tell whether fine-tuning has improved anything, or whether a good prompt would have been enough.
:::

:::quiz
A chatbot should answer questions about prices that change every week. What fits best?
- [ ] Fine-tune weekly
- [x] Retrieve the current price list for each question
- [ ] Raise the temperature
> Changing facts belong into the context, not into the weights.
:::

## Read the originals

- Ovadia and colleagues (2023), [Fine-Tuning or Retrieval? Comparing Knowledge Injection in LLMs](https://arxiv.org/abs/2312.05934)
