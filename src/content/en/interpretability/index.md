A language model has billions of parameters, and we know every one of them. Yet nobody can simply read off *why* it wrote this word and not another. **Interpretability** is the attempt to change that: a kind of biology for artificial networks.

## Why look inside?

- **To check reasons.** What a model says about itself [need not be true](/reasoning/faithfulness). The calculation cannot lie.
- **To find errors.** Is the model looking at the illness in the X-ray, or at the label of the hospital?
- **To supervise.** A model that behaves well in every test may do so for [the wrong reasons](/safety/oversight).
- **Out of curiosity.** Something writes poems, and we do not know how.

## Looking is not enough

Suppose a neuron always lights up at praise. Does it *cause* the friendly answer, or does it just happen to run alongside? To find out, you have to intervene: switch it off and see what changes. Try it on this tiny network, which decides whether a sentence is praise:

:::widget NeuronDetective

Each neuron has a job, and you can discover it without being told. In a real model there are millions of them, and as we shall see, hardly any has only *one* job.

## The tools

| Question | Tool |
|---|---|
| Is this information in there? | [Probes](/interpretability/probes) |
| Why is one neuron responsible for so many things? | [Superposition](/interpretability/superposition) |
| Which concepts is the model using right now? | [Features](/interpretability/features) |
| Which parts work together? | [Circuits](/interpretability/circuits) |
| What happens if I turn a concept up? | [Steering](/interpretability/steering) |

:::warning Early days
Only small parts of small tasks are well understood. No one can yet explain completely how a large model arrives at an answer.
:::

:::quiz
A neuron is active in every sentence about dogs. What has been shown?
- [ ] The neuron makes the model talk about dogs
- [x] Only that the two occur together
- [ ] The neuron stands for dogs and nothing else
> Whether it has an effect is shown only by an intervention. And it may be active for quite different things too.
:::
