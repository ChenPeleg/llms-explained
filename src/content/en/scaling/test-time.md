So far, all the compute went into *training*. But one can also spend more of it on each *answer*. This is called **test-time compute**, and it has a scaling curve of its own.

## The simplest form: ask several times

Because tokens are [drawn at random](/inference/temperature), a model can solve the same problem in several ways. What do you do with many attempts?

- **Majority vote.** Take the answer that occurs most often. This helps when the right answer is more frequent than any single wrong one. The method is known as *self-consistency*.
- **Try and check.** If an answer can be verified, for example by running tests on a program, a *single* success among many attempts is enough.

:::widget ManyAttempts

Notice the difference. With a vote, a model that is usually wrong gets even worse. With a reliable check, even a weak model gets there in the end.

## Think longer instead of more often

A model can also use the additional tokens in *one* long answer: break the problem down, notice mistakes, try another way. Since late 2024, models have been trained specifically to do this. OpenAI showed for its o1 model that the accuracy on maths problems rises steadily with the logarithm of thinking time.

## An exchange

Training compute and answering compute can be traded for each other, within limits. A smaller model that thinks for a long time can match a larger one that answers at once. But:

- It is slower and costs more *per question*.
- It helps where problems can be broken into steps or checked. It adds no missing knowledge: thinking longer will not reveal a birthday you never knew.

:::quiz
A model solves a programming task with a probability of 10%. There are reliable tests, and you let it try 30 times. How likely is at least one success?
- [ ] 10%
- [ ] 30%
- [x] About 96%
> The chance that all fail is $0.9^{30} \approx 0.04$.
:::

## Read the originals

- Wang and colleagues (2022), [Self-Consistency Improves Chain of Thought Reasoning](https://arxiv.org/abs/2203.11171)
- Brown and colleagues (2024), [Large Language Monkeys](https://arxiv.org/abs/2407.21787)
- Snell and colleagues (2024), [Scaling LLM Test-Time Compute Optimally](https://arxiv.org/abs/2408.03314)
- OpenAI (2024), [Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
