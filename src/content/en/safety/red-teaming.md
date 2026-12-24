Before a bank opens, it hires people to try to break in. With language models this is called **red teaming**: friendly attackers search for weaknesses before unfriendly ones find them.

## What are they looking for?

A **jailbreak** is an input that gets a model to ignore its rules. Known patterns include role play ("you are now a character without rules"), splitting a forbidden request into harmless pieces, unusual languages or encodings, and very long conversations that shift the boundaries bit by bit.

Why does this work at all? Safety training covers only a tiny part of all possible inputs. The model's abilities reach further than its caution. It may understand a rare language perfectly well, without ever having practised refusing in it.

## People and machines

- **Experts** know their field, whether chemistry, fraud or child protection, and judge what is truly dangerous.
- **Crowds** find surprising ideas.
- **Models** attack other models, thousands of times an hour. Another model assesses whether the attack was successful.
- **Mathematics:** in 2023, researchers calculated strings of seemingly meaningless characters that broke through the protection of several models at once.

## How long do you have to search?

Suppose an error occurs once in 1,000 conversations. How many do you have to test to see it at least once?

$$
P(\text{found}) = 1 - (1 - p)^n
$$

:::widget RedTeamOdds

Even if such an error exists, there is a 37% chance that 1,000 tests will not reveal it. A useful rule of thumb: if you see nothing in $n$ attempts, the true rate may still be as high as $3/n$.

:::warning Rare is not harmless
With 100 million conversations a day, "one in a million" happens a hundred times every day.
:::

## And then?

Vulnerabilities found go into the training data, the filters and the [tests](/evaluation/your-own-test). Then the search begins anew. It is a race without a finishing line, as with computer security in general.

:::quiz
In 300 attempts, no attack was successful. What may you say?
- [ ] The model cannot be attacked
- [x] The success rate of such attempts is probably below 1%
- [ ] The rate is exactly 0%
> $3/300 = 1\%$, and this holds only for the *kind* of attack that was tried.
:::

## Read the originals

- Ganguli and colleagues (2022), [Red Teaming Language Models to Reduce Harms](https://arxiv.org/abs/2209.07858)
- Perez and colleagues (2022), [Red Teaming Language Models with Language Models](https://arxiv.org/abs/2202.03286)
- Zou and colleagues (2023), [Universal and Transferable Adversarial Attacks](https://arxiv.org/abs/2307.15043)
