import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { parseMarkdown, type Block } from '../../src/book/parseMarkdown';
import { PAGES } from '../../src/book/structure';
import { widgets } from '../../src/book/widgets';

const files = import.meta.glob<string>('../../src/content/{en,he}/**/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
});

const paths = PAGES.map((page) => page.path);
const pathOf = (file: string) =>
    file
        .replace(/^.*\/content\/(en|he)/, '')
        .replace(/\.md$/, '')
        .replace(/\/index$/, '');

const flatten = (blocks: Block[]): Block[] =>
    blocks.flatMap((block) => {
        if ('blocks' in block) return [block, ...flatten(block.blocks)];
        if (block.type === 'steps') {
            return [
                block,
                ...block.steps.flatMap((step) => flatten(step.blocks)),
            ];
        }
        return [block];
    });

/** Structure that must be the same in every language. */
const outline = (source: string) =>
    flatten(parseMarkdown(source)).map((block) => {
        switch (block.type) {
            case 'heading':
                return `h${block.level}`;
            case 'widget':
                return `widget ${block.name}`;
            case 'quiz':
                return `quiz ${block.options.map((o) => +o.correct).join('')}`;
            case 'list':
                return `list ${block.items.length}`;
            case 'table':
                return `table ${block.rows.length}`;
            case 'math':
                return `math ${block.tex}`;
            default:
                return block.type;
        }
    });

describe.each(Object.entries(files))('%s', (file, source) => {
    const blocks = flatten(parseMarkdown(source));
    const prose = source.replace(/```[\s\S]*?```/g, '').replace(/`[^`]+`/g, '');

    it('belongs to a page in the table of contents', () => {
        expect(paths).toContain(pathOf(file));
    });

    it('has valid demos, quizzes and tables', () => {
        for (const block of blocks) {
            if (block.type === 'widget') {
                expect(Object.keys(widgets)).toContain(block.name);
            }
            if (block.type === 'quiz') {
                expect(block.question).not.toBe('');
                expect(block.explanation).not.toBe('');
                expect(block.options.filter((o) => o.correct)).toHaveLength(1);
            }
            if (block.type === 'table') {
                for (const row of block.rows) {
                    expect(row).toHaveLength(block.head.length);
                }
            }
        }
    });

    it('has internal links that lead to pages', () => {
        for (const [, href] of prose.matchAll(/\]\((\/[^)]*)\)/g)) {
            expect(paths).toContain(href);
        }
    });

    it('has valid formulas', () => {
        const display = blocks.flatMap((b) => (b.type === 'math' ? b.tex : []));
        const inline = [
            ...prose
                .replace(/^\$\$$[\s\S]*?^\$\$$/gm, '')
                .matchAll(/\$([^$\s](?:[^$\n]*[^$\s])?)\$/g),
        ].map((match) => match[1]);
        for (const tex of [...display, ...inline]) {
            katex.renderToString(tex, { throwOnError: true, strict: 'error' });
        }
    });

    it('writes number pairs as formulas, since right-to-left text flips them', () => {
        if (!file.includes('/he/')) return;
        const text = prose
            .replace(/^\$\$$[\s\S]*?^\$\$$/gm, '')
            .replace(/\$[^$\n]+\$/g, '');
        expect(text).not.toMatch(/\(-?[\d.]+(, ?-?[\d.]+)+\)/);
    });

    it('has the same structure in English and Hebrew', () => {
        const other = file.includes('/en/')
            ? file.replace('/en/', '/he/')
            : file.replace('/he/', '/en/');
        expect(files[other]).toBeDefined();
        expect(outline(source)).toEqual(outline(files[other]));
    });
});
