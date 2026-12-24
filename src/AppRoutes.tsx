import { lazy } from 'react';
import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import MainLayout from './layouts/MainLayout';

/** Renders pages written in src/content; loaded on demand with KaTeX. */
const BookPage = lazy(() => import('./book/BookPage'));

export function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="*" element={<BookPage />} />
            </Route>
        </Routes>
    );
}
