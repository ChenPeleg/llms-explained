import { Language } from '../models/Language';
import { useGlobalState } from '../stores/GlobalState';

/** Text in the book's languages. Arabic falls back to English when absent. */
export interface Localized {
    en: string;
    he: string;
    ar?: string;
}

export const pick = (text: Localized, language: Language): string =>
    text[language] ?? text.en;

/** Hook returning `l(en, he, ar?)`, for short strings that live next to their UI. */
export const useLocalized = () => {
    const { globalState } = useGlobalState();
    const language = globalState.language;
    return {
        language,
        l: (en: string, he: string, ar?: string) =>
            pick({ en, he, ar }, language),
        pick: (text: Localized) => pick(text, language),
    };
};
