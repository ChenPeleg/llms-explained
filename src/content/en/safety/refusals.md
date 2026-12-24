"How do I kill a Python process?" Early safety-trained models sometimes refused to answer, because of the word "kill". Refusing sounds safe, but every unjustified refusal is a mistake too.

## Two kinds of error

- **Too lenient:** the model helps with something really harmful.
- **Too strict:** the model refuses a harmless request.

Whoever reduces one usually increases the other. Move the threshold:

:::widget RefusalThreshold

A perfect threshold does not exist as long as the two groups overlap. What helps is *better understanding*, which pulls the groups apart. A rough filter sees the word "kill". A good model sees that it is about computers.

## What matters in the decision

- **Intention and context:** a nurse asks about dangerous doses for a different reason than most.
- **Availability:** what is in every encyclopedia gives nobody new abilities.
- **Extent of the damage:** with most topics, the benefit outweighs a small risk. With weapons of mass destruction, even a tiny probability is too much.

## Better than yes or no

Often there is a third way: explain the general principle and leave out the dangerous detail, ask about the purpose, point to help. A good refusal is short, does not lecture, and says what *is* possible.

## Where does refusing sit in the model?

In 2024, researchers found that refusing in many open models depends largely on a *single* direction in the [space of hidden vectors](/transformer/residual-stream). If it is removed, the model hardly refuses anything any more. That is fascinating for research, and sobering for safety: with open weights, trained caution can be undone fairly easily.

:::quiz
A model refuses 100% of dangerous requests, and also 30% of harmless ones. Is that a good result?
- [ ] Yes, safety comes first
- [x] No, it is a serious error for very many people
- [ ] That cannot be measured
> Almost all requests are harmless. 30% of them are a huge number of people who were turned away for no reason, and may switch to a less careful tool.
:::

## Read the originals

- Röttger and colleagues (2023), [XSTest: A Test Suite for Identifying Exaggerated Safety Behaviours](https://arxiv.org/abs/2308.01263)
- Arditi and colleagues (2024), [Refusal in Language Models Is Mediated by a Single Direction](https://arxiv.org/abs/2406.11717)
