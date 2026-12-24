Is this message spam? One of the oldest good answers uses nothing but word counts and a rule from the 18th century.

## The idea

By Bayes' rule, the probability of a category given the words is proportional to

$$
P(\text{spam} \mid w_1 \dots w_n) \propto P(\text{spam}) \prod_{i=1}^{n} P(w_i \mid \text{spam})
$$

In words: start with how common spam is, and then let every word vote. *Prize* is much more frequent in spam, so it pushes one way. *Meeting* pushes the other.

It is called **naive** because it assumes that words are independent of each other. That is plainly false: after *New*, the word *York* is hardly a surprise. The probabilities it reports are therefore often exaggerated. Even so, the *decision* is right remarkably often.

## Train and test it

The filter below learns from twelve short messages. Write your own message and see each word's vote.

:::widget SpamFilter

## Three practical details

- **Add logarithms instead of multiplying.** The product of hundreds of small probabilities becomes too small for a computer to represent. Sums of logarithms have no such problem.
- **Smoothing.** A word never seen in spam would give probability zero and veto everything. Adding one to each count prevents that.
- **Unknown words** cast no vote.

## Logistic regression

A close relative uses the same word counts, but *learns* one weight per word directly from the labels. If two words always appear together, it can share the credit instead of counting the evidence twice. With enough data it is usually more accurate.

It is also a neural network with a single neuron, and the last layer of many neural classifiers has exactly this form.

:::quiz
Why is Naive Bayes "naive"?
- [ ] It can only distinguish two categories
- [x] It assumes that the words are independent of each other, given the category
- [ ] It ignores how common each category is
> The assumption is wrong for real language, but it makes the calculation simple and often leads to the right decision.
:::
