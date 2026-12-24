A pupil who saw the exam the evening before gets top marks. That says nothing about their ability. With models, exactly this happens, and usually nobody intended it.

## How does the exam get into the training data?

Benchmarks are public. Their questions are on websites, in code repositories, in papers and in blog posts. Anyone who collects half the internet collects them too. This is called **contamination**.

:::widget ContaminationDemo

## Tracking it down

- **Search for overlaps.** Compare each test question with the training data, for example for matching passages of 13 words, as was done for GPT-3. This requires access to the data, and slightly altered copies slip through.
- **Rephrase.** Change names and numbers in the questions. If the result falls sharply, the model had learned the answers rather than the way to them.
- **Make up a new exam.** In 2024, researchers wrote *GSM1k*, new problems in the style of GSM8K. Some models did up to 13 points worse, while the leading ones hardly changed.

## Prevention

- **Private questions** that are never published. The disadvantage: nobody can check the exam.
- **Fresh questions**, for example from this year's competitions, that did not yet exist when the model was trained.
- **A canary string:** a unique random sequence in the test files. Whoever builds training data can filter it out, and whoever finds it in a model knows that the test was read.

:::key Memorised is not the same as understood
Contamination does not make a model worse, only the *measurement*. The danger is that we trust it with something it cannot do.
:::

:::quiz
A model solves 90% of the well-known questions, but only 60% of similar new ones. What is the likely explanation?
- [ ] The new questions are always harder
- [x] Many known questions were in the training data
- [ ] The model is too small
> New questions *could* of course be harder. That is why one checks with people or other models that both are equally difficult.
:::

## Read the originals

- Brown and colleagues (2020), [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165), section 4
- Zhang and colleagues (2024), [A Careful Examination of Large Language Model Performance on Grade School Arithmetic](https://arxiv.org/abs/2405.00332)
