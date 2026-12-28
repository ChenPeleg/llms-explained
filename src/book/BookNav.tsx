import { useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { useLocalized } from './localized';
import { useProgress } from './progress';
import { PARTS, type Chapter } from './structure';

const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex min-w-0 flex-1 items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors ${
        isActive
            ? 'bg-blue-50 font-semibold text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
    }`;

const ReadMark = ({ path }: { path: string }) => {
    const { read } = useProgress();
    const { l } = useLocalized();
    return read.includes(path) ? (
        <span
            className="ms-auto text-xs text-green-600 dark:text-green-400"
            role="img"
            aria-label={l('Read', 'נקרא', 'مقروءة')}
        >
            ✓
        </span>
    ) : null;
};

interface ChapterItemProps {
    chapter: Chapter;
    onNavigate?: () => void;
}

const ChapterItem = ({ chapter, onNavigate }: ChapterItemProps) => {
    const { pathname } = useLocation();
    const { l, pick } = useLocalized();
    const chapterPath = `/${chapter.id}`;
    const isCurrent =
        pathname === chapterPath || pathname.startsWith(`${chapterPath}/`);
    // Null until the reader toggles it: the current chapter is open by default.
    const [toggled, setToggled] = useState<boolean | null>(null);
    const isOpen = toggled ?? isCurrent;

    return (
        <li>
            <div className="flex items-center">
                <NavLink
                    to={chapterPath}
                    end
                    className={linkClass}
                    onClick={onNavigate}
                >
                    <span aria-hidden="true">{chapter.emoji}</span>
                    <span>{pick(chapter.title)}</span>
                    <ReadMark path={chapterPath} />
                </NavLink>
                {chapter.sections.length > 0 && (
                    <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`${l('Sections of', 'תתי-פרקים של', 'أقسام')} ${pick(chapter.title)}`}
                        onClick={() => setToggled(!isOpen)}
                        className="rounded p-1.5 text-xs text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                    >
                        <span
                            aria-hidden="true"
                            className={`inline-block ${isOpen ? 'rotate-90' : 'rtl:-scale-x-100'}`}
                        >
                            ▸
                        </span>
                    </button>
                )}
            </div>
            {isOpen && chapter.sections.length > 0 && (
                <ul className="ms-4 border-s border-gray-200 ps-2 dark:border-gray-700">
                    {chapter.sections.map((section) => {
                        const path = `${chapterPath}/${section.slug}`;
                        return (
                            <li key={section.slug} className="flex">
                                <NavLink
                                    to={path}
                                    className={linkClass}
                                    onClick={onNavigate}
                                >
                                    <span>{pick(section.title)}</span>
                                    <ReadMark path={path} />
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            )}
        </li>
    );
};

/** The book's table of contents, used by the sidebar and the mobile menu. */
const BookNav = ({ onNavigate }: { onNavigate?: () => void }) => {
    const { l, pick } = useLocalized();
    return (
        <>
            <NavLink to="/" end className={linkClass} onClick={onNavigate}>
                <span aria-hidden="true">🏠</span>
                {l('Home', 'בית', 'الرئيسية')}
            </NavLink>
            <NavLink to="/glossary" className={linkClass} onClick={onNavigate}>
                <span aria-hidden="true">📖</span>
                {l('Glossary', 'מילון מונחים', 'مسرد المصطلحات')}
            </NavLink>
            {PARTS.map((part) => (
                <div key={part.title.en} className="mt-4">
                    <p className="mb-1 px-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
                        {pick(part.title)}
                    </p>
                    <ul className="space-y-0.5">
                        {part.chapters.map((chapter) => (
                            <ChapterItem
                                key={chapter.id}
                                chapter={chapter}
                                onNavigate={onNavigate}
                            />
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
};

export default BookNav;
