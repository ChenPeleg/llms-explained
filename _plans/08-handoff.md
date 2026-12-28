# Handoff: the interactive book

Written on 2026-12-24, when work was stopped at the owner's request.
The checklist is in `07-interactive-book.md`. How to write pages and demos is in `src/content/README.md`.

## State in short

- The site is now a book with 18 chapters and 151 pages, each in English and Hebrew, with 122 interactive demos.
- Arabic has a translated interface, but the pages themselves fall back to English.
- Everything in the first table is merged. Reasoning models comes with this handoff.
- The Multimodal chapter is only a draft and is **not** on the site.

## Done

| Pull request   | Content                                                                         |
| -------------- | ------------------------------------------------------------------------------- |
| #28            | Foundation: table of contents, progress, previous/next, Markdown pages, quizzes |
| #29            | New: History of neural networks, NLP and LLMs                                   |
| #30            | Deepened: Attention                                                             |
| #31            | Deepened: Transformer                                                           |
| #32            | Deepened: Tokenization, with real GPT tokenizers in the browser                 |
| #33            | Deepened: Embeddings, with real word vectors                                    |
| #34            | Deepened: Pre-Transformer Techniques                                            |
| #35            | Deepened: Training                                                              |
| #36            | Deepened: Inference                                                             |
| #37            | Deepened: Scaling Laws                                                          |
| #38            | Deepened: Fine-Tuning. The last of the old page components was removed          |
| #39            | New: The Math You Need                                                          |
| #40            | New: Training Data                                                              |
| #41            | New: Modern Architectures                                                       |
| #42            | New: Serving and Quantization                                                   |
| #43            | New: Evaluation                                                                 |
| #44            | New: Alignment and Safety                                                       |
| #45            | New: Retrieval, Tools and Agents                                                |
| With this file | New: Reasoning Models, 7 pages and 7 demos                                      |

## Missing

### 1. Multimodal models (started)

The text of all 6 pages is written in both languages, in `_plans/drafts/multimodal/{en,he}`.
It has not been through the content tests or looked at in the browser. To finish it:

1. Move the folders to `src/content/en/multimodal` and `src/content/he/multimodal`.
2. Build the 6 demos that the pages already name, in `src/book/widgets`:

| Demo              | Page             | Idea                                                                     |
| ----------------- | ---------------- | ------------------------------------------------------------------------ |
| `ModalityTokens`  | index            | Compare the tokens needed for text, an image, sound and video            |
| `PatchGrid`       | images-to-tokens | Cut a small picture into patches, change the patch size, count tokens    |
| `ClipMatching`    | clip             | Table of image-text similarities with the matching pairs on the diagonal |
| `ImageInSentence` | vision-language  | Show image vectors inserted between ordinary word tokens                 |
| `SoundMixer`      | sound            | Mix tones, show the wave and its frequencies                             |
| `NoiseSteps`      | image-generation | Add noise to a small picture step by step                                |

3. Add the chapter to `src/book/structure.ts` and tick it in `07-interactive-book.md`.

### 2. Not started

- **Interpretability:** new chapter. Several pages already touch on it: `attention/what-heads-learn`,
  `transformer/output-layer` (logit lens), `transformer/residual-stream`, `safety/refusals`. Link them to it.
- **Glossary and search.**
- **Project: build a tiny GPT.**
- **Further passes over the thinnest pages.**

### 3. Should be checked

- **Facts and links** (checked on 2026-12-28).
    - All 181 arXiv links in the book lead to the intended paper.
    - In the chapters from #39 on, the main figures were compared with the papers or with search results that
      quote them. Four were wrong and are corrected: alignment faking (14%, not 12%), GSM1k (up to 8 points,
      not 13), FineWeb-Edu (about 460,000 rated pages, not half a million) and R1-Zero (78%, not 71%, in the
      current version of the paper).
    - Seen only in search results, because this network blocks the sites: the links to ACM, Anthropic,
      Common Crawl, City University (BM25), OpenAI, Princeton (Broder), Simon Willison, USENIX and vLLM.
    - Not confirmed at all: that the links to Shannon's paper (Harvard), modelcontextprotocol.io and the
      llama.cpp repository open. Open these once in a browser.
    - Not checked: figures in the chapters before #39, and general statements without a source.
- **Hebrew.** No native speaker has proofread it.
- **Demos.** The tests make sure that each one renders without errors, and the calculations in the helper
  modules are tested. Most were looked at only in their starting state, not clicked through.
- **Size.** The build warns about chunks over 500 kB. These are the vocabularies of the GPT tokenizers.

## How to continue

- `npm run` lists the scripts. Before each pull request, these passed: lint, type check, build and all unit tests.
- The tests in `test/book/content.test.ts` require the same outline in English and Hebrew: headings, list
  lengths, table rows, formulas, demos and the position of the right quiz answer. Links must lead to existing pages.
- In Hebrew text, write pairs of numbers as formulas, and check mixed Hebrew and Latin text in the browser.
- The owner's rule: one pull request per big step, merged once its checks pass.
