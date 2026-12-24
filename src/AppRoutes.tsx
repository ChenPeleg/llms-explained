import { lazy } from 'react';
import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import TrainingPage from './pages/TrainingPage';
import InferencePage from './pages/InferencePage';
import ScalingLawsPage from './pages/ScalingLawsPage';
import FineTuningPage from './pages/FineTuningPage';
import PreTransformerTechniquesPage from './pages/PreTransformerTechniquesPage';
import NextTokenPage from './pages/training/NextTokenPage';
import MaskedLMPage from './pages/training/MaskedLMPage';
import LossPage from './pages/training/LossPage';
import TemperaturePage from './pages/inference/TemperaturePage';
import TopKPPage from './pages/inference/TopKPPage';
import BeamSearchPage from './pages/inference/BeamSearchPage';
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
                <Route path="/training">
                    <Route index element={<TrainingPage />} />
                    <Route path="next-token" element={<NextTokenPage />} />
                    <Route path="masked-lm" element={<MaskedLMPage />} />
                    <Route path="loss" element={<LossPage />} />
                </Route>
                <Route path="/inference">
                    <Route index element={<InferencePage />} />
                    <Route path="temperature" element={<TemperaturePage />} />
                    <Route path="top-k-top-p" element={<TopKPPage />} />
                    <Route path="beam-search" element={<BeamSearchPage />} />
                </Route>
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
                <Route
                    path="pre-transformer-techniques"
                    element={<PreTransformerTechniquesPage />}
                />
                <Route path="*" element={<BookPage />} />
            </Route>
        </Routes>
    );
}
