import { Language } from '../models/Language';
import { buildIndex, type SearchEntry } from './search';

const loaded = new Map<string, Promise<SearchEntry[]>>();

const read = async (language: 'en' | 'he') => {
    const { default: files } =
        language === 'he'
            ? await import('./searchTextHe')
            : await import('./searchTextEn');
    return buildIndex(
        Object.fromEntries(
            Object.entries(files).map(([file, source]) => [
                file
                    .replace(/^.*\/content\/(?:en|he)/, '')
                    .replace(/(?:\/index)?\.md$/, ''),
                source,
            ])
        )
    );
};

/** The whole book's text in one language, downloaded on the first search. */
export const loadSearch = (language: Language) => {
    const key = language === Language.Hebrew ? 'he' : 'en';
    let index = loaded.get(key);
    if (!index) {
        index = read(key);
        loaded.set(key, index);
        // A failed download may be tried again.
        index.catch(() => loaded.delete(key));
    }
    return index;
};
