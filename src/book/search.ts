import { GLOSSARY, type Term } from './glossary';
import type { Localized } from './localized';
import { PAGES, type BookPageInfo } from './structure';

/** Markdown reduced to readable text, without links, formulas and demos. */
export const plainText = (source: string) =>
    source
        .replace(/^:::widget .*$/gm, ' ')
        .replace(
            /^:::[ \t]*(?:quiz|steps|key|note|tip|warning|details)?/gm,
            ' '
        )
        .replace(/^\$\$$[\s\S]*?^\$\$$/gm, ' ')
        .replace(/\$([^$\n]+)\$/g, (_, tex: string) =>
            tex.replace(/\\(?:text|left|right|mathbf)?|[{}]/g, '')
        )
        .replace(/^\|[-| ]+\|$/gm, ' ')
        .replace(/^```.*$/gm, ' ')
        .replace(/^- \[[ x]\] /gm, ' ')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/^(?:#{2,3}|[->]|\d+\.) /gm, ' ')
        .replace(/[*`|]/g, '')
        .replace(/\s+/g, ' ')
        .trim();

/** Lower case, without accents, vowel points and quotation marks. */
export const normalise = (text: string) =>
    text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f\u0591-\u05c7'"׳״]/g, '');

export interface SearchEntry {
    page: BookPageInfo;
    text: string;
    /** Searchable forms, made once. */
    title: string;
    headings: string;
    body: string;
}

export interface SearchResult {
    page: BookPageInfo;
    snippet: string;
    score: number;
}

const bothLanguages = (text: Localized) => normalise(`${text.en} ${text.he}`);

export const buildIndex = (sources: Record<string, string>): SearchEntry[] =>
    PAGES.flatMap((page) => {
        const source = sources[page.path];
        if (source === undefined) return [];
        const text = plainText(source);
        const headings = [...source.matchAll(/^#{2,3} (.*)$/gm)]
            .map((match) => match[1])
            .join(' ');
        return {
            page,
            text,
            title: bothLanguages(page.title),
            headings: normalise(headings),
            body: normalise(text),
        };
    });

const wordsOf = (query: string) =>
    normalise(query).split(/\s+/).filter(Boolean);

/** Finds the start of a word, also after a Hebrew prefix such as "ה". */
const matcher = (word: string) =>
    new RegExp(
        `(?<![\\p{L}\\p{N}])[ובהלמשכ]{0,3}${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`,
        'gu'
    );

const count = (text: string, pattern: RegExp) =>
    text.match(pattern)?.length ?? 0;

const LENGTH = 160;

const snippetAround = (text: string, word: string) => {
    // Position in the original text, by words, since normalising changes it.
    const words = text.split(' ');
    const pattern = matcher(word);
    const hit = words.findIndex((w) => count(normalise(w), pattern) > 0);
    const start = Math.max(0, hit - 8);
    let snippet = '';
    for (let i = start; i < words.length && snippet.length < LENGTH; i++) {
        snippet += `${words[i]} `;
    }
    return `${start > 0 ? '… ' : ''}${snippet.trim()} …`;
};

/** Pages that contain every word of the query, best first. */
export const searchPages = (
    index: SearchEntry[],
    query: string
): SearchResult[] => {
    const words = wordsOf(query);
    if (!words.length) return [];
    const patterns = words.map(matcher);
    return index
        .flatMap(({ page, text, title, headings, body }) => {
            let score = 0;
            for (const pattern of patterns) {
                const own =
                    20 * Math.min(1, count(title, pattern)) +
                    5 * Math.min(2, count(headings, pattern)) +
                    Math.min(8, count(body, pattern));
                if (!own) return [];
                score += own;
            }
            return { page, score, snippet: snippetAround(text, words[0]) };
        })
        .sort((a, b) => b.score - a.score);
};

/** Glossary entries whose name contains every word of the query. */
export const searchTerms = (query: string): Term[] => {
    const patterns = wordsOf(query).map(matcher);
    if (!patterns.length) return [];
    return GLOSSARY.filter(({ name }) =>
        patterns.every((pattern) => count(bothLanguages(name), pattern) > 0)
    );
};
