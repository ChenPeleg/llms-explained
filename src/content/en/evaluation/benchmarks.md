A **benchmark** is an exam for models: the same questions for everyone, with known answers and a clear score.

## Well-known exams

| Name | What is tested | Scope |
|---|---|---|
| MMLU | Knowledge in 57 subjects, multiple choice | about 14,000 questions |
| GSM8K | Word problems for primary school | 1,319 test questions |
| HumanEval | Writing small Python functions | 164 tasks |
| GPQA | Science questions that even experts find hard | 448 questions |
| SWE-bench | Repairing real errors in real projects | 2,294 tasks |

In code there is an elegant way to check: simply run the program. If all the tests pass, it is correct, no matter how it was written.

## How does one ask at all?

The same model can get different results on the same benchmark, depending on how the question is put:

:::widget PromptSensitivity

- **Zero-shot or few-shot:** are examples shown first?
- **Reading the answer:** is the model allowed to write freely, or does one only compare the probabilities of A, B, C and D?
- **Thinking first:** is it allowed to calculate step by step before answering?

So always compare only numbers measured in the *same* way.

## The life cycle of a benchmark

At first it is far too difficult. Then models get better, and at some point they reach the ceiling. After that, it can no longer distinguish good ones from very good ones. It is **saturated**, and a harder one is needed. MMLU went through this path in about four years.

There is a second reason why nobody reaches 100%: some of the *questions* are wrong. When researchers re-examined part of MMLU in 2024, they estimated errors in about 6.5% of the questions.

:::quiz
Two reports state 71% and 74% on the same benchmark. What do you check first?
- [ ] Which company is larger
- [x] Whether both were measured with the same procedure
- [ ] Whether the models are the same size
> Examples in the prompt or thinking first can easily make a difference of more than three points.
:::

## Read the originals

- Hendrycks and colleagues (2020), [Measuring Massive Multitask Language Understanding](https://arxiv.org/abs/2009.03300)
- Cobbe and colleagues (2021), [Training Verifiers to Solve Math Word Problems](https://arxiv.org/abs/2110.14168)
- Chen and colleagues (2021), [Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374)
- Gema and colleagues (2024), [Are We Done with MMLU?](https://arxiv.org/abs/2406.04127)
