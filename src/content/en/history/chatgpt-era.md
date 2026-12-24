GPT-3 was impressive but awkward. Ask it a question and it might answer, or it might continue with five more questions, because that is also what text on the internet does. Turning a text predictor into an assistant took one more step.

## Learning to follow instructions

In early 2022 OpenAI described **InstructGPT**. People wrote good answers for the model to imitate, then ranked its attempts, and those rankings were used to train it further. This last stage is called *reinforcement learning from human feedback* (RLHF). People preferred the answers of a 1.3-billion-parameter InstructGPT model over those of the original GPT-3, which was more than 100 times larger.

The lesson was that usefulness depends on how a model is trained to behave, not only on its size. The [Fine-Tuning](/finetuning) chapter explains how this works.

## 30 November 2022

OpenAI released **ChatGPT** as a free "research preview": a model trained this way, behind a simple chat box. Within days it had over a million users. Little about the underlying technique was new. What changed was that anyone could try it.

## The field opens up

| Year | Development | Why it mattered |
|---|---|---|
| 2023 | GPT-4, Claude, and later Gemini | Several capable assistants, some accepting images as well as text |
| 2023 | LLaMA from Meta, then Llama 2 and Mistral 7B | Capable models with downloadable weights that people could run and adapt |
| 2024 | Longer context windows | Whole books or codebases in a single prompt |
| 2024 | OpenAI o1 | Models trained to reason at length before answering |
| 2025 | DeepSeek-R1 | A strong reasoning model with open weights and a published recipe |

## Thinking before answering

In 2022 researchers noticed that asking for step-by-step work, called *chain of thought*, made large models better at multi-step problems. From 2024, *reasoning models* built this in: reinforcement learning rewards them for reaching correct answers, and they learn to spend more computation on harder questions.

At the same time, models gained *tools*. They can search, run code and call other programs, and act in several steps as *agents*.

## Problems that are not solved

- **Hallucination.** Models can state false things fluently and confidently.
- **Bias.** They absorb patterns, including harmful ones, from their training data.
- **Evaluation.** Tests leak into training data and are quickly outgrown.
- **Cost, copyright and control.** Who pays, whose text was used, and who decides how a model behaves are still debated.

:::warning This page ages faster than the others
The field moves quickly. Treat the last few years here as a sketch of directions, not a complete list of models.
:::

:::quiz
What does the InstructGPT result show?
- [ ] Bigger models always give better answers
- [x] Training a model on human feedback can matter more to users than raw size
- [ ] Human feedback removes hallucinations
> A model over 100 times smaller was preferred, because it did what people asked. It could still make things up.
:::

## Read the originals

- Ouyang and colleagues (2022), [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155)
- Wei and colleagues (2022), [Chain-of-Thought Prompting](https://arxiv.org/abs/2201.11903)
- Touvron and colleagues (2023), [LLaMA](https://arxiv.org/abs/2302.13971)
- DeepSeek-AI (2025), [DeepSeek-R1](https://arxiv.org/abs/2501.12948)
