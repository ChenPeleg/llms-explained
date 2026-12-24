import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AppRoutes } from '../../src/AppRoutes';
import { PAGES } from '../../src/book/structure';
import { injectedServices } from '../../src/services/injection/injectedServices';
import { ServicesProvider } from '../../src/services/provider/ServicesProvider';
import { GlobalStateContextProvider } from '../../src/stores/GlobalState';

const files = Object.keys(import.meta.glob('../../src/content/he/**/*.md'));
const isWritten = (path: string) =>
    files.some((file) =>
        [`/he${path}.md`, `/he${path}/index.md`].some((end) =>
            file.endsWith(end)
        )
    );
const WRITTEN_PAGES = PAGES.filter((page) => isWritten(page.path));
const OTHER_PAGES = PAGES.filter((page) => !isWritten(page.path));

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

const findTitle = (name: string) =>
    screen.findByRole('heading', { level: 1, name }, { timeout: 5000 });

describe('book navigation', () => {
    // Loaded on demand by the app: do it once here, outside test timeouts.
    beforeAll(() => import('../../src/book/BookPage'), 30_000);

    // The app remembers the chosen language.
    beforeEach(() => localStorage.clear());

    it.each(WRITTEN_PAGES)('shows $path under its title', async (page) => {
        renderApp(page.path);
        await findTitle(page.title.he);
        await waitFor(() =>
            expect(document.querySelector('[aria-busy="true"]')).toBeNull()
        );
        expect(screen.queryByText('העמוד הזה לא קיים.')).toBeNull();
    });

    it.each(OTHER_PAGES)('has a page at $path', ({ path }) => {
        renderApp(path);
        expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    });

    it('shows text from the content folder in the current language', async () => {
        renderApp('/history');
        await findTitle('היסטוריה של בינה לשונית');
        expect(
            await screen.findByRole('heading', {
                name: 'שלושה סיפורים שהפכו לאחד',
            })
        ).toBeTruthy();

        await userEvent.click(screen.getByRole('button', { name: 'EN' }));
        expect(
            await screen.findByRole('heading', {
                name: 'Three stories that became one',
            })
        ).toBeTruthy();
    });

    it('says so when a page does not exist', async () => {
        renderApp('/no-such-page');
        expect(await screen.findByText('העמוד הזה לא קיים.')).toBeTruthy();
    });

    it('goes to the next page and marks the current one as read', async () => {
        renderApp('/history');
        await findTitle('היסטוריה של בינה לשונית');
        const footer = within(
            screen.getByRole('navigation', { name: 'הקודם והבא' })
        );
        await userEvent.click(footer.getByRole('link'));
        await findTitle(PAGES[1].title.he);
        expect(screen.getAllByRole('img', { name: 'נקרא' })).toHaveLength(1);
    });
});
