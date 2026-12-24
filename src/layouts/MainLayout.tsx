import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import PageFooter from '../book/PageFooter';
import { setLastPage } from '../book/progress';
import { findPageIndex } from '../book/structure';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

/**
 * Main Layout
 * Wraps all pages with a persistent navbar and sidebar
 */
const MainLayout = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
        if (findPageIndex(pathname) >= 0) setLastPage(pathname);
    }, [pathname]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            <Navbar />
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                <div className="flex gap-8">
                    <Sidebar />
                    <main className="min-w-0 flex-1">
                        <Suspense fallback={<div className="min-h-screen" />}>
                            <Outlet />
                        </Suspense>
                        <PageFooter />
                    </main>
                </div>
            </div>
        </div>
    );
};

export default MainLayout;
