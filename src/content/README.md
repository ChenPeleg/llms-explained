# Book content

Each page is one Markdown file per language: `<language>/<chapter>/<slug>.md`
(`index.md` opens a chapter). Titles and order live in `src/book/structure.ts`.
Pages missing in a language are shown in English.

`test/book/content.test.ts` checks that every page has English and Hebrew text
with matching structure, and that links, formulas, quizzes and demos are valid.

## Supported syntax

- `## heading`, `### heading`, paragraphs, `-` and `1.` lists (one line per item, no nesting)
- `**bold**`, `*italic*`, `` `code` ``, `[label](/chapter/slug)`, `$tex$`
- Tables, fenced code, `>` quotes
- A `$$` line, TeX, and a `$$` line for a display formula
- Containers, which cannot be nested and end with a `:::` line:

```
:::key Title            (or note, tip, warning, details)
Any of the syntax above.
:::

:::steps
### First step title
Text
### Second step title
Text
:::

:::quiz
The question?
- [ ] Wrong answer
- [x] Right answer
> Explanation, shown after answering correctly.
:::

:::widget NameOfFileInBookWidgets
```

## Adding a demo

Create `src/book/widgets/<Name>.tsx` with a default export, built from `kit.tsx`.
Write its texts inline with `l('English', 'עברית')` from `useLocalized`.
