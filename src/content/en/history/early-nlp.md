Getting computers to handle language was one of the first things people tried to do with them. The first approach seemed obvious: language has rules, so write the rules down.

## Can machines think?

In 1950 Alan Turing proposed replacing that vague question with a game. A judge chats in writing with a person and with a machine. If the judge cannot reliably tell which is which, on what grounds would we deny that the machine thinks? Language was at the centre of the question from the very beginning.

## Translation, and overconfidence

In 1954 a Georgetown University and IBM demonstration translated more than sixty Russian sentences into English. The system knew 250 words and six grammar rules, and the sentences had been chosen to fit. Its authors suggested that machine translation could be largely solved within a few years.

It was not. In 1966 the ALPAC report concluded that machine translation was slower, less accurate and more expensive than human translation, and US funding was cut sharply.

## Chomsky and grammar

In *Syntactic Structures* (1957), Noam Chomsky described language as a formal system of rules that generates sentences. His famous example, "Colorless green ideas sleep furiously", is grammatical yet meaningless, and he used it to argue that grammar cannot be reduced to how probable a sentence is. That argument helped steer the field away from statistics for decades.

## ELIZA: the illusion of understanding

In 1966 Joseph Weizenbaum of MIT published ELIZA. Its best-known script imitated a psychotherapist by matching patterns and turning the user's words into questions. It understood nothing. Weizenbaum was disturbed by how readily people confided in it. Attributing understanding to a program because it talks well is still called the *ELIZA effect*.

Here is a tiny version, with only a handful of rules. See how quickly it charms you, and how quickly it breaks.

:::widget ElizaChat

## SHRDLU: real understanding, tiny world

Around 1970 Terry Winograd's SHRDLU could follow instructions such as "pick up the big red block", ask about ambiguities and explain its actions. It truly connected words to a world, but that world was a simulated table with some blocks on it. Extending it to the real world would have meant writing down everything a person knows.

:::key Why rules failed
Language has endless exceptions and ambiguity, and it relies on common sense that nobody writes down. Every new rule fixed some sentences and broke others.
:::

:::quiz
What does the "ELIZA effect" describe?
- [ ] A program that passes the Turing test
- [ ] Rules that break when a sentence is ambiguous
- [x] People attributing understanding to a program that only manipulates text
> ELIZA matched patterns, yet people felt understood by it. The effect is worth remembering when judging today's chatbots.
:::

## Read the originals

- Turing (1950), *Computing Machinery and Intelligence*
- Weizenbaum (1966), *ELIZA: A Computer Program for the Study of Natural Language Communication Between Man and Machine*
