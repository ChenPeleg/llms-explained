import { Language } from '../models/Language';

const files = import.meta.glob<string>('../content/{en,he}/**/*.md', {
    query: '?raw',
    import: 'default',
});

export interface LoadedContent {
    source: string;
    /** The language the text is actually in, which may be the fallback. */
    language: Language;
}

/** Loads a page's Markdown, falling back to English. Null if there is none. */
export const loadContent = async (
    path: string,
    language: Language
): Promise<LoadedContent | null> => {
    const [, chapter, slug = 'index'] = path.split('/');
    for (const candidate of [language, Language.English]) {
        const load = files[`../content/${candidate}/${chapter}/${slug}.md`];
        if (load) return { source: await load(), language: candidate };
    }
    return null;
};
