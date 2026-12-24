Tokens are the currency of language models. You pay per token, you wait per token, and you have a limited number of them per request. A little budgeting goes a long way.

## What fills the context window

Everything the model reads and writes shares one window:

- the system instructions;
- the conversation so far, sent again on every turn;
- documents, search results and tool definitions;
- the new question;
- the answer itself.

:::widget TokenBudget

Play with the number of turns. Because the whole history is sent each time, a long conversation costs much more than the sum of its messages. The total input grows roughly with the *square* of the number of turns.

## Rough estimates

For English text, OpenAI's rule of thumb is about 4 characters or three quarters of a word per token. So 1,000 tokens are around 750 words. Other languages, code and tables can differ a lot, so measure when it matters.

## Saving tokens without losing quality

**Cut the padding.** These ask for the same thing, counted with GPT-4o's vocabulary:

| Prompt | Tokens |
|---|---|
| I would like you to please provide me with a summary of the following text. | 16 |
| Summarise this text. | 6 |

**Choose compact formats.** The same data as JSON takes 12 tokens, and as plain lines 8:

```text
{"name": "Dana", "age": 31}

name: Dana
age: 31
```

**Put the stable part first.** Many providers cache the beginning of a prompt and charge less when it repeats. Keep fixed instructions at the start and changing content at the end. The [KV-cache](/attention/kv-cache) explains why only a shared *beginning* can be reused.

**Limit the answer.** Output tokens are usually more expensive than input tokens, and slower. Ask for the length you need.

:::warning Do not economise on clarity
A short, vague prompt that needs three retries is more expensive than a clear one. Remove empty words, not useful information.
:::

:::quiz
A chat has 20 turns, and the full history is sent every time. What happens to the total number of input tokens if the conversation doubles to 40 turns?
- [ ] It doubles
- [x] It becomes about four times larger
- [ ] It stays the same because of the context window
> Every turn sends everything before it, so the total grows roughly with the square of the number of turns. Caching lowers the price, not the count.
:::
