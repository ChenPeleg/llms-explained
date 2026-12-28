import { useState } from 'react';
import { Link } from 'react-router';
import { GLOSSARY } from '../book/glossary';
import { useLocalized } from '../book/localized';
import { normalise } from '../book/search';
import { findPageIndex, PAGES } from '../book/structure';

/** The most important words with short definitions, in alphabetical order. */
const GlossaryPage = () => {
    const { l, language, pick } = useLocalized();
    const [filter, setFilter] = useState('');
    const wanted = normalise(filter.trim());
    const terms = GLOSSARY.filter(({ name, meaning }) =>
        normalise(`${name.en} ${name.he} ${pick(meaning)}`).includes(wanted)
    ).sort((a, b) => pick(a.name).localeCompare(pick(b.name), language));

    return (
        <div>
            <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
                {l('Glossary', 'מילון מונחים', 'مسرد المصطلحات')}
            </h1>
            <p className="mb-4 text-gray-600 dark:text-gray-300">
                {l(
                    'The most important words in one sentence each, with a link to the page that explains them.',
                    'המילים החשובות ביותר, כל אחת במשפט אחד, עם קישור לעמוד שמסביר אותה.',
                    'أهم المصطلحات، كل منها في جملة واحدة، مع رابط إلى الصفحة التي تشرحه.'
                )}
            </p>
            <input
                type="search"
                dir="auto"
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                aria-label={l('Filter', 'סינון', 'تصفية')}
                placeholder={l('Filter', 'סינון', 'تصفية')}
                className="mb-6 w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            />
            <dl className="grid gap-4 md:grid-cols-2">
                {terms.map(({ name, meaning, path }) => (
                    <div
                        key={name.en}
                        className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
                    >
                        <dt className="font-semibold text-gray-900 dark:text-gray-100">
                            <bdi>{pick(name)}</bdi>
                            {pick(name) !== name.en && (
                                <span className="ms-2 inline-block text-sm font-normal text-gray-500 dark:text-gray-400">
                                    <bdi>{name.en}</bdi>
                                </span>
                            )}
                        </dt>
                        <dd className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                            {pick(meaning)}{' '}
                            <Link
                                to={path}
                                className="text-blue-700 underline dark:text-blue-300"
                            >
                                {pick(PAGES[findPageIndex(path)].title)}
                            </Link>
                        </dd>
                    </div>
                ))}
            </dl>
            {terms.length === 0 && (
                <p className="text-gray-600 dark:text-gray-400" role="status">
                    {l(
                        'No word matches. Try the search instead.',
                        'אין מילה מתאימה. נסו את החיפוש.',
                        'لا توجد نتائج. جرّب البحث.'
                    )}
                </p>
            )}
        </div>
    );
};

export default GlossaryPage;
