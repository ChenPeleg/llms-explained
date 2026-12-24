import { Link, useLocation } from 'react-router';
import { useLocalized } from './localized';
import { setPageRead, useProgress } from './progress';
import { findPageIndex, PAGES } from './structure';

/** "Mark as read" plus previous/next links, shown under every book page. */
const PageFooter = () => {
    const { pathname } = useLocation();
    const { l, pick } = useLocalized();
    const { read } = useProgress();
    const index = findPageIndex(pathname);
    if (index < 0) return null;

    const page = PAGES[index];
    const previous = PAGES[index - 1];
    const next = PAGES[index + 1];
    const isRead = read.includes(page.path);
    const linkClass =
        'flex-1 rounded-xl border border-gray-200 bg-white p-4 text-gray-900 hover:border-blue-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:hover:border-blue-500';
    const hintClass = 'block text-xs text-gray-500 dark:text-gray-400';

    return (
        <footer className="mt-10 border-t border-gray-200 pt-6 dark:border-gray-800">
            <button
                type="button"
                aria-pressed={isRead}
                onClick={() => setPageRead(page.path, !isRead)}
                className={`mb-5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    isRead
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
            >
                {isRead
                    ? l('✓ Read', '✓ נקרא', '✓ مقروءة')
                    : l('Mark as read', 'סימון כנקרא', 'وضع علامة مقروءة')}
            </button>
            <nav
                className="flex flex-col gap-3 sm:flex-row"
                aria-label={l(
                    'Previous and next',
                    'הקודם והבא',
                    'السابق والتالي'
                )}
            >
                {previous && (
                    <Link to={previous.path} className={linkClass}>
                        <span className={hintClass}>
                            {l('Previous', 'הקודם', 'السابق')}
                        </span>
                        {pick(previous.title)}
                    </Link>
                )}
                {next && (
                    <Link
                        to={next.path}
                        className={`${linkClass} text-end`}
                        onClick={() => setPageRead(page.path, true)}
                    >
                        <span className={hintClass}>
                            {l('Next', 'הבא', 'التالي')}
                        </span>
                        {pick(next.title)}
                    </Link>
                )}
            </nav>
        </footer>
    );
};

export default PageFooter;
