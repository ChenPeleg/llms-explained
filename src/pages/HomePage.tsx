import { Link } from 'react-router';
import { useLocalized } from '../book/localized';
import { useProgress } from '../book/progress';
import { findPageIndex, PAGES, PARTS, type Chapter } from '../book/structure';
import { useTranslate } from '../hooks/useTranslate';

const ChapterCard = ({ chapter }: { chapter: Chapter }) => {
    const { l, pick } = useLocalized();
    const { read } = useProgress();
    const pages = PAGES.filter((page) => page.chapter === chapter);
    const readCount = pages.filter((page) => read.includes(page.path)).length;

    return (
        <Link
            to={`/${chapter.id}`}
            className="group flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
        >
            <div className="mb-2 flex items-center gap-3">
                <span className="text-2xl" aria-hidden="true">
                    {chapter.emoji}
                </span>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 dark:text-gray-100 dark:group-hover:text-blue-400">
                    {pick(chapter.title)}
                </h3>
            </div>
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                {pick(chapter.description)}
            </p>
            <div className="mt-auto flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                    <div
                        className="h-full bg-green-500"
                        style={{
                            width: `${(readCount / pages.length) * 100}%`,
                        }}
                    />
                </div>
                {readCount}/{pages.length} {l('read', 'נקראו', 'مقروءة')}
            </div>
        </Link>
    );
};

/**
 * Home Page
 * The book's cover: intro, continue button and all chapters by part.
 */
const HomePage = () => {
    const { t } = useTranslate();
    const { l, pick } = useLocalized();
    const { last } = useProgress();
    const lastPage = last === null ? undefined : PAGES[findPageIndex(last)];

    return (
        <div>
            <div className="mb-10">
                <h1 className="mb-3 text-4xl font-bold text-gray-900 dark:text-gray-100">
                    {t('home_hero_title')}
                </h1>
                <p className="mb-5 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
                    {t('home_hero_desc')}
                </p>
                <Link
                    to={(lastPage ?? PAGES[0]).path}
                    className="inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
                >
                    {lastPage
                        ? `${l('Continue:', 'המשך קריאה:', 'متابعة:')} ${pick(lastPage.title)}`
                        : l('Start reading', 'התחלת קריאה', 'ابدأ القراءة')}
                </Link>
            </div>

            {PARTS.map((part) => (
                <section key={part.title.en} className="mb-10">
                    <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-gray-100">
                        {pick(part.title)}
                    </h2>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {part.chapters.map((chapter) => (
                            <ChapterCard key={chapter.id} chapter={chapter} />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};

export default HomePage;
