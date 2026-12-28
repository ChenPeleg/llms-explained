import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { loadSearch } from '../book/loadSearch';
import { useLocalized } from '../book/localized';
import { searchPages, searchTerms, type SearchEntry } from '../book/search';

const SHOWN = 20;

/** Searches the text of the whole book, in the current language. */
const SearchPage = () => {
    const { l, language, pick } = useLocalized();
    const [params, setParams] = useSearchParams();
    // Kept here as well, because the address is updated too late for typing.
    const [query, setQuery] = useState(params.get('q') ?? '');
    const [index, setIndex] = useState<{
        language: string;
        entries: SearchEntry[] | null;
    }>();

    useEffect(() => {
        let isCurrent = true;
        const show = (entries: SearchEntry[] | null) => {
            if (isCurrent) setIndex({ language, entries });
        };
        loadSearch(language).then(show, () => show(null));
        return () => {
            isCurrent = false;
        };
    }, [language]);

    const ready = index?.language === language ? index.entries : undefined;
    const results = ready ? searchPages(ready, query) : [];
    const terms = searchTerms(query).slice(0, 3);

    return (
        <div>
            <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-100">
                {l('Search the book', 'חיפוש בספר', 'البحث في الكتاب')}
            </h1>
            <input
                type="search"
                autoFocus
                dir="auto"
                value={query}
                onChange={({ target: { value } }) => {
                    setQuery(value);
                    setParams(value ? { q: value } : {}, { replace: true });
                }}
                aria-label={l('Search', 'חיפוש', 'بحث')}
                placeholder={l(
                    'For example: temperature',
                    'למשל: טמפרטורה',
                    'مثلاً: temperature'
                )}
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            />
            <p
                className="my-4 text-sm text-gray-600 dark:text-gray-400"
                role="status"
            >
                {!query.trim()
                    ? ''
                    : ready === undefined
                      ? l('Loading…', 'טוען…', 'جارٍ التحميل…')
                      : ready === null
                        ? l(
                              'The search could not be loaded. Check the connection and reload the page.',
                              'לא ניתן היה לטעון את החיפוש. בדקו את החיבור וטענו את העמוד מחדש.',
                              'تعذّر تحميل البحث. تحقّق من الاتصال وأعد تحميل الصفحة.'
                          )
                        : l(
                              `Pages found: ${results.length}`,
                              `עמודים שנמצאו: ${results.length}`,
                              `الصفحات: ${results.length}`
                          )}
            </p>
            {terms.length > 0 && (
                <dl className="mb-6 space-y-3 rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900/50 dark:bg-blue-900/10">
                    {terms.map((term) => (
                        <div key={term.name.en}>
                            <dt className="font-semibold text-gray-900 dark:text-gray-100">
                                {pick(term.name)}
                            </dt>
                            <dd className="text-sm text-gray-700 dark:text-gray-300">
                                {pick(term.meaning)}
                            </dd>
                        </div>
                    ))}
                </dl>
            )}
            <ul className="space-y-3">
                {results.slice(0, SHOWN).map(({ page, snippet }) => (
                    <li key={page.path}>
                        <Link
                            to={page.path}
                            className="block rounded-xl border border-gray-200 bg-white p-4 hover:border-blue-400 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-500"
                        >
                            <span className="font-semibold text-blue-700 dark:text-blue-300">
                                {pick(page.title)}
                            </span>
                            {page.section && (
                                <span className="ms-2 text-xs text-gray-500 dark:text-gray-400">
                                    {pick(page.chapter.title)}
                                </span>
                            )}
                            <span
                                dir="auto"
                                className="mt-1 block text-sm text-gray-600 dark:text-gray-400"
                            >
                                {snippet}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SearchPage;
