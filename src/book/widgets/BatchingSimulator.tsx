import { useState } from 'react';
import { continuousBatching, staticBatching, usedShare } from '../batching';
import { useLocalized } from '../localized';
import { percent, seededRandom } from '../math';
import { Button, Choice, Frame, Slider, Stat } from './kit';

const COLORS = [
    'bg-blue-600',
    'bg-amber-700',
    'bg-green-700',
    'bg-purple-600',
    'bg-teal-700',
    'bg-rose-600',
];

const BatchingSimulator = () => {
    const { l } = useLocalized();
    const [mode, setMode] = useState<'static' | 'continuous'>('static');
    const [seats, setSeats] = useState(3);
    const [seed, setSeed] = useState(4);
    const random = seededRandom(seed);
    const lengths = Array.from({ length: 9 }, () =>
        Math.max(1, Math.round(11 * random() ** 2))
    );
    const plan = (mode === 'static' ? staticBatching : continuousBatching)(
        lengths,
        seats
    );

    return (
        <Frame
            title={l('Nine requests, few seats', 'תשע בקשות, מעט מקומות')}
            hint={l(
                'Each row is a seat, each column a step. The number tells the request.',
                'כל שורה היא מקום, כל עמודה היא צעד. המספר מציין את הבקשה.'
            )}
        >
            <div className="mb-4 flex flex-wrap items-center gap-3">
                <Choice
                    label={l('Method', 'שיטה')}
                    value={mode}
                    onChange={setMode}
                    options={[
                        { value: 'static', label: l('Static', 'סטטית') },
                        {
                            value: 'continuous',
                            label: l('Continuous', 'רציפה'),
                        },
                    ]}
                />
                <Button onClick={() => setSeed(seed + 1)}>
                    {l('Other requests', 'בקשות אחרות')}
                </Button>
            </div>
            <Slider
                label={l('Seats', 'מקומות')}
                value={seats}
                min={1}
                max={6}
                onChange={setSeats}
            />
            <div className="my-4 space-y-1 overflow-x-auto pb-1">
                {plan.map((row, seat) => (
                    <div key={seat} className="flex gap-0.5">
                        {row.map((request, step) => (
                            <span
                                key={step}
                                className={`h-7 min-w-4 flex-1 rounded-sm text-center text-xs leading-7 text-white ${request === null ? 'bg-gray-200 dark:bg-gray-700' : COLORS[request % COLORS.length]}`}
                            >
                                {request === null ? '' : request + 1}
                            </span>
                        ))}
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l(
                        'Steps until all are done',
                        'צעדים עד שכולן גמורות'
                    )}
                    value={String(plan[0].length)}
                />
                <Stat
                    label={l('Seats in use', 'מקומות מנוצלים')}
                    value={percent(usedShare(plan))}
                />
            </div>
        </Frame>
    );
};

export default BatchingSimulator;
