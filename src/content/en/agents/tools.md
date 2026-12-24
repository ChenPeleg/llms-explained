What is 48,317 × 6,952? A language model guesses [token by token](/tokenization) and is often slightly off. A calculator never is. So why not let the model use one?

## How a tool call works

:::steps
### Describe
The program tells the model which tools exist: name, purpose, and which details they need.
### Request
Instead of an answer, the model writes a request in a fixed format.
### Execute
The program recognises the request, carries it out and appends the result to the text.
### Continue
The model reads the result and goes on writing, either an answer or the next request.
:::

:::widget ToolCallTrace

A request usually looks like this:

```
{
  "tool": "calculator",
  "input": { "expression": "48317 * 6952" }
}
```

So that the format is always valid, [structured output](/inference/structured-output) is often used.

## How does the model learn this?

In 2023, *Toolformer* showed an elegant way: the model inserts tool calls into ordinary texts by trial, and keeps those whose result makes the following words easier to predict. Today, models are mostly trained with many examples of good tool use, and then by [reward](/finetuning/rlhf) when the task has been solved.

## Good tools for models

A tool description is a prompt. The model knows nothing except what it says there.

- **Clear names:** `search_orders` instead of `query2`.
- **Say when.** "Use this for questions about deliveries, not for returns."
- **Helpful errors.** "The date must be in the format 2025-03-14" helps. "Error 400" does not.
- **Few of them.** With a hundred tools, it becomes hard to choose the right one.

:::note A common plug
So that not every program has to connect every tool anew, there are standards. The best-known is the *Model Context Protocol* (MCP), introduced by Anthropic in 2024: a tool that speaks it works with every application that understands it.
:::

:::quiz
Who actually carries out a tool call?
- [ ] The language model
- [x] The program around the model
- [ ] The tokenizer
> The model writes only the request. The program can check it, refuse it, or ask the user first.
:::

## Read the originals

- Schick and colleagues (2023), [Toolformer](https://arxiv.org/abs/2302.04761)
- [Model Context Protocol](https://modelcontextprotocol.io/)
