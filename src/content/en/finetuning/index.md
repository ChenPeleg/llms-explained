After [pre-training](/training), a model can continue any text. But ask it "What is the capital of France?" and it may continue with "What is the capital of Spain? What is the capital of Italy?" On the internet, a question is often followed by more questions. The model is knowledgeable, but it does not know that it should *help*.

**Fine-tuning** continues the training with a much smaller, carefully chosen dataset, and turns a text predictor into an assistant.

:::widget BaseVersusTuned

## The usual path

:::steps
### Pre-training
Trillions of tokens from the internet and books. Teaches language and knowledge. Costs almost the entire budget.
### Supervised fine-tuning
Thousands of examples of good answers. Teaches the *form*: a question gets an answer. See [SFT](/finetuning/sft).
### Learning from preferences
People or models judge which of two answers is better. Teaches *quality*: helpful, honest, harmless. See [reward models](/finetuning/reward-model), [RLHF](/finetuning/rlhf) and [DPO](/finetuning/dpo).
:::

In 2022, the InstructGPT paper showed how much this achieves. People preferred the answers of a fine-tuned model with 1.3 billion parameters to those of the original GPT-3 with 175 billion.

:::key Knowledge or behaviour
Pre-training provides most of the knowledge. Fine-tuning mainly changes *behaviour*: which of its abilities the model uses, and in what style.
:::

## In this chapter

- [Supervised fine-tuning](/finetuning/sft) and [good training data](/finetuning/instruction-data).
- [LoRA](/finetuning/lora): fine-tuning on a small budget.
- [Reward models](/finetuning/reward-model), [RLHF](/finetuning/rlhf), [DPO](/finetuning/dpo) and [feedback from AI](/finetuning/ai-feedback).
- [Should you fine-tune at all?](/finetuning/when-to-fine-tune)

:::quiz
Why does a base model sometimes answer a question with more questions?
- [ ] It does not know the answer
- [x] It continues the text in a way that is likely on the internet
- [ ] Its vocabulary is too small
> Lists of questions are common in its training data. That someone expects an answer is something it learns only in fine-tuning.
:::

## Read the originals

- Ouyang and colleagues (2022), [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155)
