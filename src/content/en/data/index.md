A language model is, above all, a mirror of what it has read. Two models with the same architecture but different data are two different models. Yet the data is often the part that is talked about least.

## From the internet to the model

:::steps
### Collect
Billions of web pages, together with books, code, scientific papers and encyclopedias. See [sources](/data/sources).
### Clean
Remove menus, advertising, spam and gibberish. See [filtering](/data/filtering).
### Remove duplicates
The same text often exists a thousand times. See [deduplication](/data/deduplication).
### Mix
Decide how much of each source goes in. See [the mixture](/data/mixing).
### Pack
Turn the texts into [tokens](/tokenization) and arrange them in blocks of equal length. See [packing](/data/packing).
:::

Most of the collected text does not survive this path:

:::widget DataFunnel

## Why the effort is worthwhile

Good data works like additional [compute](/scaling/compute). In several studies, a better-filtered dataset reached the same quality with a fraction of the training. For small models in particular, selection is one of the strongest levers of all.

:::key Garbage in, garbage out
A model learns *everything* that occurs often: knowledge and grammar, but also mistakes, prejudice and boilerplate. What we leave out shapes it as much as what we put in.
:::

:::quiz
What usually happens to most of a raw web crawl?
- [ ] It is read several times
- [x] It is thrown away
- [ ] It is translated
> Of a raw crawl, often only a tenth or less remains after cleaning and deduplication.
:::
