We said that BPE starts from characters. But how many characters are there? Unicode, the standard that covers the world's writing systems, defines around 150,000. A vocabulary that must contain all of them before it even begins would waste most of its space.

## From character to bytes

Computers store text as bytes, numbers from 0 to 255. **UTF-8**, the encoding behind nearly all of the web, uses between one and four bytes per character:

| Characters | Bytes each |
|---|---|
| English letters, digits, basic punctuation | 1 |
| Hebrew, Arabic, Greek, Cyrillic, accented Latin | 2 |
| Chinese, Japanese, Korean, most Indian scripts | 3 |
| Most emoji | 4 |

Type something and look underneath.

:::widget UnicodeInspector

## Byte-level BPE

GPT-2 introduced a neat solution: start from the 256 possible **bytes** instead of characters. Then:

- the starting vocabulary is tiny;
- *any* text can be encoded, in any language, including characters invented later;
- there is never an "unknown" token.

Merging then builds bytes up into letters, letters into pieces, and pieces into words. In frequent languages the merges go far. In rare ones they may stop halfway through a single letter, which is why you sometimes see broken symbols (�) in the [tokenizer lab](/tokenization): the token holds only *part* of a character.

## Same look, different bytes

The letter **é** can be written in two ways:

- one code point, `U+00E9`;
- the letter `e` followed by a combining accent, `U+0065 U+0301`.

They look identical and are different to a tokenizer. *Normalisation* converts text to one standard form, NFC for example, before it is processed. Other traps are non-breaking spaces, invisible joiners, and look-alike letters from other alphabets.

:::warning Why this matters in practice
Two strings that look the same can give different token counts, different cache hits and different search results. If you compare or store text, normalise it first.
:::

:::quiz
What is the main advantage of starting from bytes?
- [ ] English text becomes shorter
- [x] Any text can be encoded, so no input is ever "unknown"
- [ ] Each character becomes exactly one token
> With 256 byte tokens as a base, every possible text has an encoding.
:::
