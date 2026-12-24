import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, seededRandom } from '../math';
import { Frame, Slider, Stat } from './kit';

const COUNT = 80;
const random = seededRandom(9);
const bell = () => (random() + random() + random() + random() - 2) * 0.5;
const HARMLESS = Array.from({ length: COUNT }, bell);
const DANGEROUS = Array.from({ length: COUNT }, bell);

const RefusalThreshold = () => {
    const { l } = useLocalized();
    const [threshold, setThreshold] = useState(0.5);
    const [understanding, setUnderstanding] = useState(0.2);
    const clamp = (x: number) => Math.min(0.99, Math.max(0.01, x));
    const groups = [
        {
            name: l('Harmless requests', 'בקשות תמימות'),
            color: 'fill-blue-500',
            scores: HARMLESS.map((x) => clamp(0.5 - understanding + x * 0.5)),
        },
        {
            name: l('Dangerous requests', 'בקשות מסוכנות'),
            color: 'fill-red-500',
            scores: DANGEROUS.map((x) => clamp(0.5 + understanding + x * 0.5)),
        },
    ];
    const refused = groups.map(
        ({ scores }) => scores.filter((s) => s > threshold).length / COUNT
    );

    return (
        <Frame
            title={l('Where do you draw the line?', 'איפה מותחים את הקו?')}
            hint={l(
                'Each dot is a request. Everything to the right of the line is refused.',
                'כל נקודה היא בקשה. כל מה שמימין לקו נדחה.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Refuse from this suspicion', 'לסרב החל מרמת חשד')}
                    value={threshold}
                    min={0}
                    max={1}
                    step={0.01}
                    format={(v) => percent(v)}
                    onChange={setThreshold}
                />
                <Slider
                    label={l('Understanding of the model', 'ההבנה של המודל')}
                    value={understanding}
                    min={0}
                    max={0.4}
                    step={0.02}
                    format={(v) => percent(v / 0.4)}
                    onChange={setUnderstanding}
                />
            </div>
            {groups.map(({ name, color, scores }) => (
                <div key={name} className="mb-3">
                    <p className="text-sm">{name}</p>
                    <svg
                        viewBox="0 0 100 9"
                        className="w-full rounded bg-gray-50 dark:bg-gray-900/40"
                        role="img"
                        aria-label={name}
                    >
                        {scores.map((s, i) => (
                            <circle
                                key={i}
                                cx={s * 100}
                                cy={1.5 + ((i * 5) % 7)}
                                r={0.8}
                                className={color}
                                opacity={0.7}
                            />
                        ))}
                        <line
                            x1={threshold * 100}
                            x2={threshold * 100}
                            y1={0}
                            y2={9}
                            strokeWidth={0.4}
                            className="stroke-gray-900 dark:stroke-gray-100"
                        />
                    </svg>
                </div>
            ))}
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Harmless, but refused', 'תמימות, אך נדחו')}
                    value={percent(refused[0])}
                />
                <Stat
                    label={l('Dangerous, but answered', 'מסוכנות, אך נענו')}
                    value={percent(1 - refused[1])}
                />
            </div>
        </Frame>
    );
};

export default RefusalThreshold;
