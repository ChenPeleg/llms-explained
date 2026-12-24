import { lazy } from 'react';
import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import FineTuningPage from './pages/FineTuningPage';
import SFTPage from './pages/finetuning/SFTPage';
import RLHFPage from './pages/finetuning/RLHFPage';
import LoRAPage from './pages/finetuning/LoRAPage';
import MainLayout from './layouts/MainLayout';

/** Renders pages written in src/content; loaded on demand with KaTeX. */
const BookPage = lazy(() => import('./book/BookPage'));

export function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/finetuning">
                    <Route index element={<FineTuningPage />} />
                    <Route path="sft" element={<SFTPage />} />
                    <Route path="rlhf" element={<RLHFPage />} />
                    <Route path="lora" element={<LoRAPage />} />
                </Route>
                <Route path="*" element={<BookPage />} />
            </Route>
        </Routes>
    );
}
