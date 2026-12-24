Each model family has its own tokenizer, and they are not interchangeable. Token number 1917 means one thing to GPT-4 and something else entirely to Llama. Feeding a model tokens from the wrong tokenizer gives it nonsense.

## Vocabularies over time

| Model | Method | Vocabulary size |
|---|---|---|
| BERT (2018) | WordPiece | 30,522 |
| GPT-2 (2019) | Byte-level BPE | 50,257 |
| T5 (2019) | Unigram with SentencePiece | about 32,000 |
| Llama 2 (2023) | BPE with SentencePiece | 32,000 |
| GPT-4 (2023) | Byte-level BPE, `cl100k_base` | about 100,000 |
| Llama 3 (2024) | Byte-level BPE | about 128,000 |
| GPT-4o (2024) | Byte-level BPE, `o200k_base` | about 200,000 |

The direction is clear: vocabularies grow. A bigger vocabulary means fewer tokens for the same text, above all in languages other than English.

## The same text, three generations

These counts were computed with the real vocabularies of three GPT generations.

:::widget TokenizerCompare

Compare the English sentence with the Hebrew one. In English nothing changed: 8 tokens in every generation. In Hebrew the count fell from 30 to 10.

## The trade-off of a bigger vocabulary

:::details Why not a million tokens?
- **Bigger tables.** Every entry needs a vector in the embedding table, and often another at the output. With 200,000 tokens and vectors of 4,096 numbers, that is about 800 million parameters per table.
- **Rare tokens learn little.** A token that appears only a few times in the training data has a poorly trained vector.
- **More work per step.** The model must score every entry each time it writes a token.
:::

## Counting tokens in your own code

Use the tokenizer of the model you will call. For OpenAI models there is the `tiktoken` library:

```python
import tiktoken

encoding = tiktoken.get_encoding("o200k_base")
tokens = encoding.encode("Tokenization is fun!")
print(len(tokens), [encoding.decode([t]) for t in tokens])
```

For open models, load the tokenizer that comes with the model, for example with Hugging Face's `AutoTokenizer`. Other providers offer a token-counting endpoint.

:::quiz
What is the main benefit of growing from 50,000 to 200,000 tokens?
- [ ] The model has fewer parameters
- [x] The same text needs fewer tokens, especially outside English
- [ ] Every word becomes a single token
> Common English was already efficient. The new entries mostly help other languages, code and long patterns.
:::
