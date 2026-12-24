Where does the text come from? For most models, from a handful of large sources.

## The web

**Common Crawl** is a non-profit organisation that has been saving large parts of the public web since 2008 and makes them available for free. Each crawl covers billions of pages. Almost every large model uses it, directly or in a cleaned version such as C4, RefinedWeb or FineWeb.

The web is huge and varied, but also full of advertising, copies and machine-made pages.

## Selected sources

| Source | Strength |
|---|---|
| Wikipedia | Reliable facts, clear structure |
| Books | Long, coherent texts and good style |
| Scientific papers | Specialised knowledge and formulas |
| Program code | Strict logic, exact form |
| Forums | Questions and answers, everyday language |

Code is worthwhile even for models that are not meant to program. Many teams report that it improves step-by-step reasoning, although the reasons are not completely understood.

## Real numbers: GPT-3

GPT-3 was trained on 300 billion tokens from five sources:

:::widget Gpt3Mixture

Notice the difference between *available* and *used*. Wikipedia is small, but it was read more than three times. Of the large web crawl, not even half was used.

## Languages

English dominates the web, and therefore also most models. Other languages are present to a much lesser extent, and have a further disadvantage: their words are often split into [more tokens](/tokenization/multilingual-edge-cases). Teams who want good Hebrew, Arabic or Swahili have to collect it deliberately.

## Who owns the text?

:::warning An open question
Much of the text on the web is protected by copyright. Whether training is permitted without consent is being argued in court in several countries, with different answers so far. Many publishers block crawlers by means of the `robots.txt` file, and some sell licences.
:::

:::quiz
Why did GPT-3 read Wikipedia several times, but part of the web crawl not at all?
- [ ] Wikipedia is larger
- [x] Its quality is considered higher
- [ ] The web crawl was not available
> The mixture is deliberately weighted in favour of good sources.
:::

## Read the originals

- Brown and colleagues (2020), [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165), table 2.2
- Gao and colleagues (2020), [The Pile](https://arxiv.org/abs/2101.00027)
- [Common Crawl](https://commoncrawl.org/)
