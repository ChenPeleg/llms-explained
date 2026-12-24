import BookNav from '../book/BookNav';
import { useLocalized } from '../book/localized';

/**
 * Sidebar Component
 * Persistent table of contents for desktop screens
 */
const Sidebar = () => {
    const { l } = useLocalized();
    return (
        <aside className="hidden w-64 shrink-0 lg:block">
            <nav
                className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto py-6 pe-2"
                aria-label={l(
                    'Table of contents',
                    'תוכן העניינים',
                    'المحتويات'
                )}
            >
                <BookNav />
            </nav>
        </aside>
    );
};

export default Sidebar;
