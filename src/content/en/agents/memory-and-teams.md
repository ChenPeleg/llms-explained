An agent works for hours on a large task. At some point its context window is full. What now? And would two agents be faster?

## Memory outside the head

When the window is full, something has to go. There are several ways to lose as little as possible:

- **Summarise:** replace the long history with a short summary. Details disappear, so the goal and open points must be kept word for word.
- **Write notes:** the agent keeps a file with decisions and tasks, and reads it when needed. This is surprisingly effective and easy to check.
- **Search:** store old conversations and [look them up](/agents/retrieval) when necessary.
- **Throw away tool results:** a web page that has been evaluated no longer has to stay in full.

:::widget MemoryCompaction

## Several agents

One agent splits up the task, others each work on a part with their *own* context. This is worthwhile when the parts are independent, for example when researching ten companies at the same time.

| Advantage | Price |
|---|---|
| Much at the same time | Many times more tokens |
| Each has a clear head for its part | Knowledge has to be passed on |
| One can check another | Misunderstandings, contradictory decisions |

In writing a program together, a single agent with good notes is often better. Every decision depends on the previous ones, and whoever does not know them builds past them.

:::key The oldest wisdom of teamwork
What is not passed on is lost. A subtask needs everything a stranger would need: the goal, the background, the limits and the desired form of the result.
:::

:::quiz
When are several agents particularly worthwhile?
- [x] When the parts can be worked on independently of each other
- [ ] When each step builds on the previous one
- [ ] When as few tokens as possible should be used
> Independent parts need little coordination. With closely connected ones, coordinating eats up the gain.
:::

## Read on

- Packer and colleagues (2023), [MemGPT: Towards LLMs as Operating Systems](https://arxiv.org/abs/2310.08560)
- Anthropic (2025), [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
