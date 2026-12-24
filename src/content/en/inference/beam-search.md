[Greedy decoding](/inference/greedy) commits to the best next word and never looks back. **Beam search** keeps several half-finished sentences alive at once and picks the best *complete* one.

## The best start is not always the best sentence

The probability of a sentence is the product of the probabilities of its words. A modest first word can be followed by very certain ones, and win in the end.

:::widget BeamTree

Greedy decoding takes "The" at 50% and then faces weak continuations. Two beams also keep "Once" alive, and find the better sentence.

## How it works

:::steps
### Expand
Extend each of the $k$ current beams with every possible next token.
### Score
Add up the logarithms of the probabilities. Adding logarithms is the same as multiplying probabilities, without numbers that become vanishingly small.
### Prune
Keep only the $k$ best candidates overall.
### Finish
When beams reach the end token, compare them. Because every extra word lowers the product, scores are usually divided by the length, or short sentences would always win.
:::

With $k = 1$, this is greedy decoding. Typical values were 4 to 10. The cost grows accordingly.

## Why chatbots do not use it

Beam search was the standard in machine translation and speech recognition, where the output should be *one* faithful sentence. For open conversation it works poorly:

- **The most probable text is not the best text.** It is generic and repetitive, as Holtzman and colleagues showed.
- **It is expensive.** Several versions have to be computed at once.
- **It does not fit streaming.** The leading sentence may still change, so words cannot be shown immediately.

The idea of comparing several candidates lives on, though. For hard problems, one can generate many full answers and choose the best, which is called *best-of-n*.

:::quiz
What does beam search with four beams guarantee?
- [ ] The most probable sentence of all
- [ ] Four times more creativity
- [x] Neither of these; it just examines more candidates than greedy decoding
> It is still a shortcut. The truly best sentence may have been pruned early because it started badly.
:::

## Read the originals

- Sutskever, Vinyals & Le (2014), [Sequence to Sequence Learning with Neural Networks](https://arxiv.org/abs/1409.3215)
- Wu and colleagues (2016), [Google's Neural Machine Translation System](https://arxiv.org/abs/1609.08144): length normalisation
