import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AppRoutes } from '../../src/AppRoutes';
import { GLOSSARY } from '../../src/book/glossary';
import { loadSearch } from '../../src/book/loadSearch';
import {
    plainText,
    searchPages,
    searchTerms,
    type SearchEntry,
} from '../../src/book/search';
import { PAGES } from '../../src/book/structure';
import { Language } from '../../src/models/Language';
import { injectedServices } from '../../src/services/injection/injectedServices';
import { ServicesProvider } from '../../src/services/provider/ServicesProvider';
import { GlobalStateContextProvider } from '../../src/stores/GlobalState';

const paths = PAGES.map((page) => page.path);

describe('glossary', () => {
    it('leads only to existing pages and names every term once', () => {
        for (const { path } of GLOSSARY) expect(paths).toContain(path);
        for (const language of ['en', 'he'] as const) {
            const names = GLOSSARY.map((term) => term.name[language]);
            expect(new Set(names).size).toBe(names.length);
        }
    });
});

it('plainText keeps words and drops markup', () => {
    expect(
        plainText(
            '## A **bold** title\n\n:::widget Demo\n\n:::key Note\nSee [this](/page).\n:::\n\n$$\nx^2\n$$\n\n- [x] Yes $x_{1}$'
        )
    ).toBe('A bold title Note See this. Yes x_1');
});

describe('search', () => {
    let en: SearchEntry[];
    let he: SearchEntry[];
    beforeAll(async () => {
        en = await loadSearch(Language.English);
        he = await loadSearch(Language.Hebrew);
    }, 30_000);
    const first = (index: SearchEntry[], query: string) =>
        searchPages(index, query)[0]?.page.path;

    it('knows every page in both languages', () => {
        expect(en.map(({ page }) => page.path)).toEqual(paths);
        expect(he.map(({ page }) => page.path)).toEqual(paths);
    });

    it('puts the page about a topic first', () => {
        expect(first(en, 'temperature')).toBe('/inference/temperature');
        expect(first(en, 'BEAM search')).toBe('/inference/beam-search');
        expect(first(he, 'טמפרטורה')).toBe('/inference/temperature');
        expect(first(he, 'superposition')).toBe(
            '/interpretability/superposition'
        );
    });

    it('needs every word and starts at the beginning of words', () => {
        expect(searchPages(en, 'temperature zzzz')).toEqual([]);
        expect(searchPages(en, 'emperature')).toEqual([]);
        expect(searchPages(en, '  ')).toEqual([]);
        expect(() => searchPages(en, 'c++ (')).not.toThrow();
    });

    it('shows the found word in the snippet', () => {
        expect(searchPages(en, 'Whisper')[0].snippet).toMatch(/Whisper/);
    });

    it('finds glossary terms by either language', () => {
        expect(searchTerms('קשב צולב')[0].name.en).toBe('Cross-attention');
        expect(searchTerms('cross-attention')[0].name.he).toBe('קשב צולב');
    });
});

describe('pages', () => {
    beforeAll(
        () =>
            Promise.all([
                import('../../src/pages/SearchPage'),
                import('../../src/pages/GlossaryPage'),
                loadSearch(Language.Hebrew),
            ]),
        30_000
    );
    beforeEach(() => localStorage.clear());

    const renderApp = (route: string) =>
        render(
            <MemoryRouter initialEntries={[route]}>
                <ServicesProvider services={injectedServices}>
                    <GlobalStateContextProvider>
                        <AppRoutes />
                    </GlobalStateContextProvider>
                </ServicesProvider>
            </MemoryRouter>
        );

    it('searches while typing', async () => {
        renderApp('/search');
        await userEvent.type(
            await screen.findByRole('searchbox', { name: 'חיפוש' }),
            'superposition'
        );
        await waitFor(() =>
            expect(screen.getByRole('status').textContent).toMatch(/\d/)
        );
        const box = screen.getByRole<HTMLInputElement>('searchbox');
        expect(box.value).toBe('superposition');
        const main = screen.getByRole('main');
        expect(
            main.querySelector('ul a[href="/interpretability/superposition"]')
        ).toBeTruthy();
    });

    it('filters the glossary', async () => {
        renderApp('/glossary');
        await userEvent.type(
            await screen.findByRole('searchbox', { name: 'סינון' }),
            'lora'
        );
        expect(screen.getAllByRole('term')).toHaveLength(1);
    });
});
