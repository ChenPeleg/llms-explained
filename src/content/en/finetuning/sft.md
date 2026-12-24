**Supervised fine-tuning** (SFT) is learning by example. We show the model many conversations in which the assistant answers well, and it learns to continue in that way.

## Hardly anything new

The method is the one from [pre-training](/training/next-token): predict the next token, measure the [loss](/training/loss), adjust the parameters. Only two things change.

**The data.** Instead of arbitrary web pages, it consists of conversations in a fixed [chat template](/inference/stopping).

**The mask.** The loss counts only for the tokens of the *assistant*. The model should learn to answer, not to write the user's questions.

:::widget LossMask

$$
L = -\frac{1}{|A|} \sum_{t \in A} \log p(x_t \mid x_{<t})
$$

Here $A$ is the set of positions that belong to the assistant's answers, including the token that ends the turn. That is how the model learns when to stop.

## Small steps

The model already knows a lot, and we do not want to destroy that. So the learning rate is considerably smaller than in pre-training, and the data is usually read only one to three times. Too much training on a narrow topic leads to **catastrophic forgetting**: the model gets better at the new task and loses abilities it had before.

## What SFT cannot do

- It shows only *good* answers. The model never learns what is bad about a bad one.
- It teaches imitation. If the examples contain facts that the model does not know, it mainly learns to *sound sure* about unknown things. This can promote made-up answers.
- For many questions, it is much easier to *judge* an answer than to write a perfect one. This idea leads to [learning from preferences](/finetuning/reward-model).

:::quiz
Why are the user's tokens left out of the loss?
- [ ] They are secret
- [x] The model should learn to answer, not to imitate the user
- [ ] The model does not see them
> The model does read them, since they are the context for the answer. It just is not graded on them.
:::

## Read the originals

- Wei and colleagues (2021), [Finetuned Language Models Are Zero-Shot Learners](https://arxiv.org/abs/2109.01652)
- Gekhman and colleagues (2024), [Does Fine-Tuning LLMs on New Knowledge Encourage Hallucinations?](https://arxiv.org/abs/2405.05904)
