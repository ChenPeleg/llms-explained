Neural networks need numbers. The simplest way to turn a word into numbers is to give each word its own position in a long list, and put a 1 there.

## The encoding

With a vocabulary of four words:

| Word | One-hot vector |
|---|---|
| cat | $(1, 0, 0, 0)$ |
| dog | $(0, 1, 0, 0)$ |
| car | $(0, 0, 1, 0)$ |
| tree | $(0, 0, 0, 1)$ |

Every word is clearly identified, and no word gets a bigger number than another. That matters: if we simply used 1, 2, 3 and 4, the network might conclude that *tree* is four times *cat*.

## Problem one: size

A real vocabulary has 50,000 entries or more. Each word becomes 50,000 numbers, of which 49,999 are zero.

## Problem two: everything is equally different

This is the deeper one. Compare any two different words with a dot product:

$$
\text{cat} \cdot \text{dog} = 1 \cdot 0 + 0 \cdot 1 + 0 \cdot 0 + 0 \cdot 0 = 0
$$

The same 0 comes out for cat and car, or cat and tree. In this encoding a cat is no more similar to a dog than to a tree.

The consequence is that nothing carries over. If the model learns something from "the cat is sleeping", that knowledge does not help with "the dog is sleeping". Every word has to be learned from zero.

## What we would like instead

- A *short* vector, hundreds of numbers instead of tens of thousands.
- Similar words with *similar* vectors, so that whatever is learned about one helps with the other.

That is an embedding. The next page shows that it is closer to one-hot than it looks.

:::quiz
What is the dot product of the one-hot vectors of "coffee" and "tea"?
- [ ] 1, because both are drinks
- [x] 0, as for any two different words
- [ ] It depends on the size of the vocabulary
> The 1s are in different positions, so every product is zero.
:::
