import { useState } from 'react';
import { useLocalized } from '../localized';
import { sum } from '../math';
import { Bar, Frame, Slider } from './kit';

/** Invented scores: knowledge, code, writing, speed, low price. */
const MODELS = [
    { name: 'Alpha', scores: [92, 88, 80, 35, 20] },
    { name: 'Beta', scores: [78, 94, 62, 60, 55] },
    { name: 'Gamma', scores: [80, 65, 93, 58, 50] },
    { name: 'Delta', scores: [61, 58, 66, 96, 95] },
];

const LeaderboardMixer = () => {
    const { l } = useLocalized();
    const [weights, setWeights] = useState([3, 3, 3, 1, 1]);
    const names = [
        l('Knowledge', 'ידע'),
        l('Programming', 'תכנות'),
        l('Writing', 'כתיבה'),
        l('Speed', 'מהירות'),
        l('Low price', 'מחיר נמוך'),
    ];
    const total = sum(weights) || 1;
    const ranking = MODELS.map(({ name, scores }) => ({
        name,
        score: sum(scores.map((s, i) => s * weights[i])) / total,
    })).sort((a, b) => b.score - a.score);

    return (
        <Frame
            title={l('Who is in first place?', 'מי במקום הראשון?')}
            hint={l(
                'Four invented models. How important is each ability to you?',
                'ארבעה מודלים מומצאים. כמה חשובה לכם כל יכולת?'
            )}
        >
            <div className="mb-5 grid gap-4 sm:grid-cols-2">
                {names.map((name, i) => (
                    <Slider
                        key={name}
                        label={name}
                        value={weights[i]}
                        min={0}
                        max={5}
                        onChange={(value) =>
                            setWeights(
                                weights.map((w, j) => (i === j ? value : w))
                            )
                        }
                    />
                ))}
            </div>
            <div className="space-y-2" aria-live="polite">
                {ranking.map(({ name, score }, i) => (
                    <Bar
                        key={name}
                        label={`${i + 1}. ${name}`}
                        fraction={score / 100}
                        value={score.toFixed(1)}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default LeaderboardMixer;
