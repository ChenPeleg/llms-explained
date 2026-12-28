# Plan: Turn the site into an interactive book

The working checklist for growing the site. Continue from the first unchecked item.
Topic ideas for the new chapters are in `06-curriculum-expansion-plan.md`.

## Decisions

- Each big step is its own pull request, merged once checks pass.
- New text is written in English and Hebrew. Arabic falls back to English.
- Text goes in `src/content`, demos in `src/book/widgets` (see `src/content/README.md`).
  When a chapter is rewritten there, delete its old page components, routes and locale keys.
- Facts cite primary sources. Toy numbers are labelled as toy numbers.

## Steps

- [x] Book foundation: table of contents, progress, previous/next, Markdown pages, quizzes
- [x] New chapter: History of neural networks, NLP and LLMs
- [x] Deepen Attention
- [x] Deepen Transformer
- [x] Deepen Tokenization
- [x] Deepen Embeddings
- [x] Deepen Pre-Transformer Techniques
- [x] Deepen Training
- [x] Deepen Inference
- [x] Deepen Scaling Laws
- [x] Deepen Fine-Tuning
- [x] New chapter: Math foundations
- [x] New chapter: Data and pre-training
- [x] New chapter: Modern architectures
- [x] New chapter: Serving and quantization
- [x] New chapter: Evaluation
- [x] New chapter: Alignment and safety
- [x] New chapter: Retrieval, tools and agents
- [x] New chapter: Reasoning models
- [x] New chapter: Multimodal models
- [x] New chapter: Interpretability
- [x] Glossary and search
- [x] Project: build a tiny GPT
- [x] Further passes over the thinnest pages (first pass: 12 pages)
