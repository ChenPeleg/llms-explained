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
- [ ] Deepen Embeddings
- [ ] Deepen Pre-Transformer Techniques
- [ ] Deepen Training
- [ ] Deepen Inference
- [ ] Deepen Scaling Laws
- [ ] Deepen Fine-Tuning
- [ ] New chapter: Math foundations
- [ ] New chapter: Data and pre-training
- [ ] New chapter: Modern architectures
- [ ] New chapter: Serving and quantization
- [ ] New chapter: Evaluation
- [ ] New chapter: Alignment and safety
- [ ] New chapter: Retrieval, tools and agents
- [ ] New chapter: Reasoning models
- [ ] New chapter: Multimodal models
- [ ] New chapter: Interpretability
- [ ] Glossary and search
- [ ] Project: build a tiny GPT
- [ ] Further passes over the thinnest pages
