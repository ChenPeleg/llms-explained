A language model can always predict one more token. How does it know that the answer is finished? And how does it know which words are yours and which are its own?

## A token that means "done"

The vocabulary holds a few special tokens that are never shown. One of them marks the **end of a turn**. In [fine-tuning](/finetuning), the model learns to produce it when an answer is complete. The program sees it and stops the loop.

So stopping is a *prediction*, like everything else. A short answer is short because the end token became the most likely one.

There are two further ways to stop:

- **A length limit.** After, say, 1,000 tokens it is over, even in the middle of a sentence. The model does not know about this limit.
- **Stop sequences.** You name a text, such as a blank line, and generation ends when it appears.

## A conversation is one long text

The model has no separate boxes for questions and answers. Before the text enters the network, a **chat template** joins all messages into a single text, with special tokens in between:

:::widget ChatTemplate

At the end stands the opening of an assistant message. The model simply continues from there.

:::key No memory between requests
On every turn, the *entire* conversation is sent again. The model remembers nothing from the last reply; it reads it anew. That is why long conversations become slower and more expensive, and why the [KV-cache](/attention/kv-cache) matters so much.
:::

## Details that matter

- **Every model has its own template.** With the wrong one, a good model suddenly appears confused.
- **Special tokens must not come from the user.** If a user types the characters of a special token, they must be treated as ordinary text. Otherwise the user could fake a system message.

:::quiz
An answer breaks off in the middle of a sentence. What is the most likely cause?
- [ ] The model produced the end token
- [x] The length limit was reached
- [ ] The temperature was too low
> The limit cuts from the outside. The end token normally comes only after a complete answer.
:::
