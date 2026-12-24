Quantization makes the *same* model smaller. **Distillation** trains a *new*, small model, with a large one as its teacher.

## More than the right answer

Which word completes "The cat sleeps on the …"? The training text only says: "sofa". That is *one* piece of information. A teacher model says much more:

- sofa 50%, bed 25%, carpet 15%, roof 5%, … democracy 0.0001%

So the student learns at once that bed and carpet would fit as well, and democracy would not. Geoffrey Hinton called this *dark knowledge*: it lies in the small probabilities of the wrong answers.

To bring it out more clearly, both models are read at a raised [temperature](/inference/temperature) $T$:

$$
\mathcal{L} = T^2 \cdot \text{KL}\big(\,p^{\text{teacher}}_T \,\big\|\; p^{\text{student}}_T \,\big)
$$

The KL divergence measures how far apart two distributions are. The factor $T^2$ keeps the strength of the gradients about the same.

:::widget SoftTargets

## Three ways to copy

- **Probabilities:** as above. The student needs access to the teacher's inner workings and usually the same vocabulary.
- **Texts:** the teacher writes thousands of answers, and the student is [fine-tuned](/finetuning/sft) on them. This works even if one sees only the text. Most "distilled" models today are made this way.
- **Inner layers:** the student also imitates the hidden vectors.

An early success was DistilBERT (2019): 40% smaller than BERT and 60% faster, while keeping 97% of its results in language understanding.

## The limits

- The student rarely becomes better than its teacher, and also copies its mistakes and prejudices.
- It often copies the *style* faster than the *ability*. The answers sound just as confident, but are more often wrong.
- Many providers forbid using their models' answers to train competitors.

:::quiz
Why does a student learn more per example from probabilities than from the correct word?
- [ ] Probabilities are always correct
- [x] They also show how plausible all the other words would have been
- [ ] They need less memory
> A single correct word says nothing about the alternatives. The distribution orders them all.
:::

## Read the originals

- Hinton, Vinyals & Dean (2015), [Distilling the Knowledge in a Neural Network](https://arxiv.org/abs/1503.02531)
- Sanh and colleagues (2019), [DistilBERT](https://arxiv.org/abs/1910.01108)
- Gudibande and colleagues (2023), [The False Promise of Imitating Proprietary LLMs](https://arxiv.org/abs/2305.15717)
