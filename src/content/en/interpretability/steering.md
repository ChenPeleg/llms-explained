If "cheerful" is a direction in the model, we can push it that way. No training, no new prompt: during the calculation, one simply adds a vector. This is called **steering**.

## Finding the direction

The simplest recipe takes two opposites:

$$
v = h(\text{"Love"}) - h(\text{"Hate"}) \qquad\qquad h' = h + s \cdot v
$$

One sends both words through the model and subtracts the inner vectors $h$ at a certain layer. What the two have in common cancels out, and the difference remains. This difference is then added to every new text, with a strength $s$.

:::widget SteeringDial

With a little strength, the tone changes. With too much, the model loses the thread and repeats itself, because the vector drowns out everything else.

## What it is used for

- **Tone and topic:** friendlier, more matter-of-fact, always about the sea.
- **As proof:** if a direction really stands for a concept, pushing it must change the behaviour to match. That makes steering a test for [features](/interpretability/features).
- **Safety research:** in many open models, [refusing](/safety/refusals) also depends largely on one direction. It can be strengthened or, worryingly, removed.

## Steering, prompting or training?

| Method | Effort | Precision |
|---|---|---|
| [Prompt](/history/transformer-era) | None | Good, but can be overridden |
| Steering | Small | Coarse, with side effects |
| [Fine-tuning](/finetuning) | Large | Good, but permanent |

In everyday use, a good prompt is usually the better choice. Steering is above all a tool for researchers.

:::quiz
Why does one subtract the vector for "Hate" from the vector for "Love"?
- [ ] So that the numbers get smaller
- [x] So that what they have in common drops out and the difference remains
- [ ] So that the model forgets the word "Hate"
> Both are short English words about strong feelings. This shared part should not be pushed along with the rest.
:::

## Read the originals

- Turner and colleagues (2023), [Steering Language Models With Activation Engineering](https://arxiv.org/abs/2308.10248)
- Arditi and colleagues (2024), [Refusal in Language Models Is Mediated by a Single Direction](https://arxiv.org/abs/2406.11717)
