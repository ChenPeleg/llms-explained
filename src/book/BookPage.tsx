import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router';
import 'katex/dist/katex.min.css';
import { Language } from '../models/Language';
import BookContent from './BookContent';
import InlineText from './InlineText';
import { loadContent, type LoadedContent } from './loadContent';
import { useLocalized } from './localized';
import { parseMarkdown } from './parseMarkdown';
import { findPageIndex, PAGES } from './structure';

const OnThisPage = ({
    headings,
}: {
    headings: { id: string; text: string }[];
}) => {
    const { l } = useLocalized();
    return (
        <nav
            className="not-prose my-6 rounded-xl border border-gray-200 bg-white p-4 text-sm dark:border-gray-700 dark:bg-gray-800"
            aria-label={l('On this page', 'בעמוד זה', 'في هذه الصفحة')}
        >
            <p className="mb-2 font-semibold text-gray-900 dark:text-gray-100">
                {l('On this page', 'בעמוד זה', 'في هذه الصفحة')}
            </p>
            <ul className="grid gap-1 sm:grid-cols-2">
                {headings.map((heading) => (
                    <li key={heading.id}>
                        {/* Buttons, because HashRouter owns the URL hash. */}
                        <button
                            type="button"
                            className="text-start text-blue-700 hover:underline dark:text-blue-300"
                            onClick={() =>
                                document
                                    .getElementById(heading.id)
                                    ?.scrollIntoView({ behavior: 'smooth' })
                            }
                        >
                            <InlineText text={heading.text} />
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

/** A book page whose text comes from src/content. */
const BookPage = () => {
    const { pathname } = useLocation();
    const { l, language, pick } = useLocalized();
    const page = PAGES[findPageIndex(pathname)];
    const requestKey = `${language}:${page?.path}`;
    const [loaded, setLoaded] = useState<{
        key: string;
        content: LoadedContent | null;
    }>();

    useEffect(() => {
        if (!page) return;
        let isCurrent = true;
        void loadContent(page.path, language).then((content) => {
            if (isCurrent) setLoaded({ key: requestKey, content });
        });
        return () => {
            isCurrent = false;
        };
    }, [page, language, requestKey]);

    const content = loaded?.key === requestKey ? loaded.content : undefined;
    const blocks = useMemo(
        () => (content ? parseMarkdown(content.source) : []),
        [content]
    );

    if (!page || content === null) {
        return (
            <p className="text-gray-700 dark:text-gray-300">
                {l(
                    'This page does not exist.',
                    'העמוד הזה לא קיים.',
                    'هذه الصفحة غير موجودة.'
                )}
            </p>
        );
    }

    const headings = blocks.flatMap((block) =>
        block.type === 'heading' && block.level === 2 ? [block] : []
    );
    const introLength = blocks.findIndex((block) => block.type === 'heading');
    const intro = introLength < 0 ? blocks : blocks.slice(0, introLength);
    const rest = introLength < 0 ? [] : blocks.slice(introLength);

    return (
        <article className="prose prose-gray dark:prose-invert max-w-none">
            {page.section && (
                <p className="mb-2 text-sm font-semibold text-blue-700 dark:text-blue-300">
                    {pick(page.chapter.title)}
                </p>
            )}
            <h1>{pick(page.title)}</h1>
            {content && content.language !== language && (
                <p className="rounded-lg bg-amber-50 px-4 py-2 text-sm dark:bg-amber-900/20">
                    {l(
                        'This page is shown in English.',
                        'העמוד מוצג באנגלית.',
                        'لم تُترجم هذه الصفحة إلى العربية بعد، وهي معروضة بالإنجليزية.'
                    )}
                </p>
            )}
            {/* Keyed so that quizzes and walkthroughs reset between pages. */}
            <div
                key={requestKey}
                dir={content?.language === Language.English ? 'ltr' : undefined}
                aria-busy={!content}
                className="min-h-96"
            >
                <BookContent blocks={intro} />
                {headings.length > 2 && <OnThisPage headings={headings} />}
                <BookContent blocks={rest} />
            </div>
        </article>
    );
};

export default BookPage;
