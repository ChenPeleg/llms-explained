# Handoff: the interactive book

First written on 2026-12-24. Work was taken up again on 2026-12-28, and this file is kept current.
The checklist is in `07-interactive-book.md`. How to write pages and demos is in `src/content/README.md`.

## State in short

- The site is now a book with 21 chapters and 170 pages, each in English and Hebrew, with 137 interactive demos.
- Arabic has a translated interface, but the pages themselves fall back to English.
- Everything in the table below is merged, or is merged together with this version of the file.

## Done

| Pull request | Content                                                                         |
| ------------ | ------------------------------------------------------------------------------- |
| #28          | Foundation: table of contents, progress, previous/next, Markdown pages, quizzes |
| #29          | New: History of neural networks, NLP and LLMs                                   |
| #30          | Deepened: Attention                                                             |
| #31          | Deepened: Transformer                                                           |
| #32          | Deepened: Tokenization, with real GPT tokenizers in the browser                 |
| #33          | Deepened: Embeddings, with real word vectors                                    |
| #34          | Deepened: Pre-Transformer Techniques                                            |
| #35          | Deepened: Training                                                              |
| #36          | Deepened: Inference                                                             |
| #37          | Deepened: Scaling Laws                                                          |
| #38          | Deepened: Fine-Tuning. The last of the old page components was removed          |
| #39          | New: The Math You Need                                                          |
| #40          | New: Training Data                                                              |
| #41          | New: Modern Architectures                                                       |
| #42          | New: Serving and Quantization                                                   |
| #43          | New: Evaluation                                                                 |
| #44          | New: Alignment and Safety                                                       |
| #45          | New: Retrieval, Tools and Agents                                                |
| #46          | New: Reasoning Models                                                           |
| #47          | Facts and links checked, four figures corrected                                 |
| #48          | New: Multimodal Models                                                          |
| #49          | New: Interpretability                                                           |
| #50          | New: Glossary and search                                                        |
| #51          | New chapter: Project, a tiny GPT                                                |
| #52          | Worked examples in numbers on the 12 thinnest pages                             |

## Missing

### 1. Not started

Nothing from the plan. An idea for later: the overview pages of the chapters are short on purpose, but many
section pages could get worked examples like those of #52.

### 2. Should be checked

- **Facts and links** (checked on 2026-12-28).
    - All arXiv links in the book lead to the intended paper.
    - In the chapters from #39 on, the main figures were compared with the papers or with search results that
      quote them. Four were wrong and are corrected: alignment faking (14%, not 12%), GSM1k (up to 8 points,
      not 13), FineWeb-Edu (about 460,000 rated pages, not half a million) and R1-Zero (78%, not 71%, in the
      current version of the paper).
    - Seen only in search results, because this network blocks the sites: the links to ACM, Anthropic,
      Common Crawl, City University (BM25), OpenAI, Princeton (Broder), Simon Willison, USENIX and vLLM.
    - Not confirmed at all: that the links to Shannon's paper (Harvard), modelcontextprotocol.io and the
      llama.cpp repository open. Open these once in a browser.
    - In the chapters before #39 (checked on 2026-12-29), the main figures were compared with about 50 of the
      cited papers, the token counts were recomputed with the real tokenizers, and dates in the history were
      looked up. Corrected: why Kaplan's scaling law differed from Chinchilla's (later studies refuted the
      explanation in the book), how far small models exceed the Chinchilla rule (7 to 90 times, not 10 to 100),
      the 1958 perceptron (first public showing, not first simulation) and the long-sentence results of seq2seq.
    - Not checked: general statements without a source, and figures inside demos that are labelled as toy numbers.
- **The project chapter** (#51): all its results come from real runs of `examples/tiny-gpt/gpt.py` with
  PyTorch 2.15 on a processor. Each variant was run once. It was not tried on a graphics card.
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
