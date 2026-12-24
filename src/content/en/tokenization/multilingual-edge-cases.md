A tokenizer is built from a pile of text. Whatever was common in that pile gets short codes, and whatever was rare gets long ones. Since most of the pile is usually English, speakers of other languages pay extra, literally.

## The language tax

Here is one sentence with roughly the same meaning in four languages, counted with three generations of GPT vocabularies:

| Language | GPT-2 | GPT-4 | GPT-4o |
|---|---|---|---|
| English: "I love reading books in the evening." | 8 | 8 | 8 |
| Hebrew: "אני אוהב לקרוא ספרים בערב." | 30 | 25 | 10 |
| Arabic: "أحب قراءة الكتب في المساء." | 25 | 16 | 8 |
| Japanese: "私は夜に本を読むのが好きです。" | 22 | 16 | 11 |

One sentence is only an illustration, but studies over many languages show the same picture, with some languages needing many times more tokens than English. More tokens mean three things:

- **Higher cost**, because API prices are per token.
- **Slower answers**, because text is produced one token at a time.
- **Less room**, because the context window is measured in tokens.

Newer vocabularies, trained on more balanced text, narrow the gap considerably.

## Rich words: Hebrew as an example

English puts small words next to each other: *and when the books*. Hebrew attaches them to the word itself. With the GPT-4o vocabulary:

| Word | Meaning | Tokens |
|---|---|---|
| ספר | book | 1 |
| ספרים | books | 2 |
| הספר | the book | 2 |
| כשהספרים | when the books | 4 |

Every combination of prefix, root and suffix is a different string, so few of them are frequent enough to earn their own token. Arabic, Turkish, Finnish and Hungarian have similar issues, each in its own way.

## No spaces at all

Chinese, Japanese and Thai do not separate words with spaces. A tokenizer that first splits on spaces is useless there. This is one reason [SentencePiece](/tokenization/subword-algorithms) works on the raw stream.

## Other edge cases

- **Emoji** may be built from several characters joined invisibly. One astronaut 👩‍🚀 is a woman, a joiner and a rocket: 5 tokens in GPT-4o.
- **Whitespace** counts. Indentation in code used to be expensive; newer vocabularies contain long runs of spaces as single tokens.
- **Numbers** are split into groups that ignore place value: `12345678` becomes `123`, `456`, `78`.

:::quiz
Why does the same sentence take more tokens in Hebrew than in English, in an older vocabulary?
- [ ] Hebrew sentences contain more words
- [x] Hebrew was rare in the text used to build the vocabulary, so few merges were learned for it
- [ ] Right-to-left text is encoded twice
> Direction plays no role. What matters is how often the patterns appeared while the vocabulary was built.
:::

## Read the originals

- Petrov and colleagues (2023), [Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/abs/2305.15425)
