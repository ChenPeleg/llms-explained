Does a model know that Paris is in Europe, or that "cats" is a plural? We could ask it. Or we could look into its [hidden vectors](/transformer/residual-stream) and check whether the information is there.

## A small detector

A **probe** is a very simple classifier that is trained on the inner vectors of a finished model:

:::steps
### Collect
Send many words through the model and save the vector of each at a certain layer.
### Label
Note for each word what you are interested in, for example animal or tool.
### Separate
Look for a straight line, or in many dimensions a plane, that separates the two groups.
:::

If a straight line is enough, the information is easy to read, for the following layers as well.

:::widget ProbeLine

## What was found this way

- **Languages:** the lower layers of BERT know more about parts of speech, and higher ones more about [relationships in the sentence](/attention/what-heads-learn).
- **A board game:** a small GPT was trained only on lists of moves in the game *Othello*. Nobody showed it a board. In its vectors, researchers nevertheless found the state of the board, and when they changed it there, the model made moves to match.
- **A map of the world:** in 2023, simple probes were able to read the approximate location of cities and landmarks from the vectors of Llama 2.

## The trap

A powerful probe can *learn* the task itself instead of merely reading it off. A good test is a control with random labels: if the probe learns these just as well, its success says nothing about the model.

:::key Present does not mean used
A probe shows that information is in there. It does not show that the model does anything with it. For that, you have to [intervene](/interpretability/circuits).
:::

:::quiz
A probe finds the gender of the author in a model's vectors. What does this prove?
- [ ] The model uses it for its answers
- [x] The information can be read from the vectors
- [ ] The model was trained to recognise it
> Much information is carried along without being used. That is why a probe is the beginning of an investigation, not the end.
:::

## Read the originals

- Alain & Bengio (2016), [Understanding intermediate layers using linear classifier probes](https://arxiv.org/abs/1610.01644)
- Hewitt & Liang (2019), [Designing and Interpreting Probes with Control Tasks](https://arxiv.org/abs/1909.03368)
- Li and colleagues (2022), [Emergent World Representations](https://arxiv.org/abs/2210.13382) (Othello)
- Gurnee & Tegmark (2023), [Language Models Represent Space and Time](https://arxiv.org/abs/2310.02207)
