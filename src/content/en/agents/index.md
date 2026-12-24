A bare language model is like a clever person in a room without windows, a telephone or a calculator. It knows only what it once read, and it can do nothing but write. This chapter opens the door.

## Three extensions

| Problem | Solution |
|---|---|
| It does not know your documents or today's news | [Look things up](/agents/retrieval) |
| It cannot calculate reliably or change anything | [Use tools](/agents/tools) |
| Some tasks need many steps | [Act as an agent](/agents/agent-loop) |

The model itself does not change. What changes is the program around it: which text it is given, and what happens with the text that it writes.

## What goes into the context?

In every step, the model sees only its [context window](/architectures/long-context). Everything must share this space:

:::widget ContextBudget

Choosing well what goes in is an art of its own, today often called **context engineering**. Too little, and the model has to guess. Too much, and the important things get lost in the crowd.

:::key The model proposes, the program acts
A language model never sends an email itself. It writes a text such as "send email to Dana", and an ordinary program decides whether to carry it out. This boundary is the best place for [safety](/safety/prompt-injection).
:::

:::quiz
A model without tools is asked about yesterday's football result. What is the best answer?
- [ ] The most probable result
- [x] That it cannot know, because its knowledge ends earlier
- [ ] The result of the last known match
> It cannot look anything up. Anything else would be a [hallucination](/safety/hallucinations).
:::
