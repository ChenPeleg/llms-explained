import { lazy } from 'react';
import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import ScalingLawsPage from './pages/ScalingLawsPage';
import FineTuningPage from './pages/FineTuningPage';
import ChinchillaPage from './pages/scaling/ChinchillaPage';
import EmergentPage from './pages/scaling/EmergentPage';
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
                <Route path="/scaling">
                    <Route index element={<ScalingLawsPage />} />
                    <Route path="chinchilla" element={<ChinchillaPage />} />
                    <Route
                        path="emergent-abilities"
                        element={<EmergentPage />}
                    />
                </Route>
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
