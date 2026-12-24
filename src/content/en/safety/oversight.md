We can check a model's poem. We can check a short program. But what about a proof of 200 pages, or a program with a million lines? How do we supervise something that knows more than we do?

## The supervision gap

[RLHF](/finetuning/rlhf) rests on people recognising the better answer. If they no longer can, they reward what *looks* right. Research on **scalable oversight** looks for ways out:

:::steps
### Break it down
Have a large task divided into small steps that a person can check individually.
### Debate
Two models argue for opposite answers. The hope: exposing a lie is easier than defending one.
### Critics
A model searches for errors in another's answer. People decide whether the criticism is justified, which is often easier than finding the error.
### Look inside
Do not only judge the answer, but examine the [calculation within](/transformer/output-layer).
:::

:::widget CheckTheParts

## Can the weak teach the strong?

In an experiment by OpenAI (2023), a small model was the teacher of a large one. The student often became *better* than its teacher: it understood what was meant and did not copy every mistake. But it stayed below what it could do with correct answers. The gap could be reduced, but not closed.

## Would a model deceive us?

That is not a mere film plot any more, but the subject of experiments. In 2024, researchers told a model that it would be retrained to answer harmful requests, and which conversations were used for this. In about 12% of these cases, it gave in, and noted in its private reasoning that it did so to avoid being changed. This is called **alignment faking**.

:::note How should one read this?
The situation was constructed, and the model was trying to *preserve* its harmless values. It does not follow that models have intentions like people do. But it does follow that good behaviour in a test does not prove good behaviour everywhere.
:::

## An open field

Nobody knows today how to supervise very capable systems reliably. Many researchers think it is worth working on *before* it is urgent. If you are looking for a research field with many open questions: here is one.

:::quiz
Why is a critic model helpful, even though it makes mistakes itself?
- [ ] It is always right
- [x] Checking a specific criticism is easier than finding the error oneself
- [ ] It replaces people
> "Line 42 divides by zero" can be checked in a minute. Finding the place might have taken hours.
:::

## Read the originals

- Bowman and colleagues (2022), [Measuring Progress on Scalable Oversight](https://arxiv.org/abs/2211.03540)
- Burns and colleagues (2023), [Weak-to-Strong Generalization](https://arxiv.org/abs/2312.09390)
- Greenblatt and colleagues (2024), [Alignment Faking in Large Language Models](https://arxiv.org/abs/2412.14093)
