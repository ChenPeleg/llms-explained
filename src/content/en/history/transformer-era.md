In June 2017 eight authors, most of them at Google, posted a paper with a cheeky title: *Attention Is All You Need*. Its architecture, the **Transformer**, sits behind nearly every large language model today.

## What the Transformer removed

It threw out recurrence. Every word looks at every other word directly, through attention, and all positions are processed at the same time during training. Two things followed:

- **Speed.** Training parallelises very well on GPUs and TPUs, so far bigger models became practical.
- **Reach.** The first and last word of a passage are one step apart instead of hundreds.

The paper was about translation. Its lasting effect was that people now had an architecture that kept improving as it grew.

## 2018: pre-train once, use everywhere

Until then, most language tasks needed their own labelled dataset and their own model. In 2018 a new recipe took over: first train on huge amounts of raw text, then adapt.

| Model | Which part of the Transformer | How it learns | Strength |
|---|---|---|---|
| GPT (OpenAI, June 2018) | Decoder | Predict the next token | Generating text |
| BERT (Google, October 2018) | Encoder | Fill in hidden words | Understanding text |

ELMo, published earlier that year, had shown with LSTMs that word vectors should depend on their context. BERT then set new records on many benchmarks at once. For a while it looked like the winner.

## 2019–2020: size changes behaviour

OpenAI kept enlarging the GPT recipe. **GPT-2** (2019, 1.5 billion parameters) wrote passages coherent enough that OpenAI first released it only in stages, citing concerns about misuse.

**GPT-3** (2020, 175 billion parameters) brought a real surprise. Show it a few examples of a task inside the prompt, and it often continues the pattern correctly with no training at all. This is called *in-context learning* or *few-shot prompting*.

:::widget ParameterGrowth

## The scaling hypothesis

In the same year, Jared Kaplan and colleagues at OpenAI measured how a model's error falls as parameters, data and compute grow. The curves were strikingly smooth and predictable. Building a larger model became something like an engineering plan, not a gamble. In 2022 DeepMind's *Chinchilla* study corrected the recipe: many large models had been trained on far too little text for their size. The [Scaling Laws](/scaling) chapter covers this in detail.

:::quiz
What was the surprising ability of GPT-3?
- [ ] It could be trained without a GPU
- [x] It could perform new tasks from a few examples in the prompt, without further training
- [ ] It could verify whether its own answers were true
> In-context learning turned "train a model for this task" into "describe the task in the prompt".
:::

## Read the originals

- Vaswani and colleagues (2017), [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- Devlin and colleagues (2018), [BERT](https://arxiv.org/abs/1810.04805)
- Brown and colleagues (2020), [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165)
- Kaplan and colleagues (2020), [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361)
