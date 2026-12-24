import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Frame, Slider } from './kit';

const WINDOW = 32000;
const COLORS = [
    'bg-blue-500',
    'bg-purple-500',
    'bg-amber-500',
    'bg-teal-500',
    'bg-green-500',
];

const ContextBudget = () => {
    const { l } = useLocalized();
    const [sizes, setSizes] = useState([1500, 3000, 12000, 8000, 4000]);
    const names = [
        l('Instructions', 'הוראות'),
        l('Descriptions of tools', 'תיאורי כלים'),
        l('Documents found', 'מסמכים שנמצאו'),
        l('Conversation so far', 'השיחה עד עכשיו'),
        l('Room for the answer', 'מקום לתשובה'),
    ];
    const total = sizes.reduce((a, b) => a + b, 0);
    const scale = Math.max(WINDOW, total);

    return (
        <Frame
            title={l('One window for everything', 'חלון אחד להכול')}
            hint={l(
                'A window of 32,000 tokens. Divide it up.',
                'חלון של 32,000 טוקנים. חלקו אותו.'
            )}
        >
            <div className="mb-2 flex h-8 overflow-hidden rounded bg-gray-200 dark:bg-gray-700">
                {sizes.map((size, i) => (
                    <div
                        key={names[i]}
                        className={COLORS[i]}
                        style={{ width: `${(size / scale) * 100}%` }}
                    />
                ))}
            </div>
            <p
                aria-live="polite"
                className={`mb-5 text-sm font-semibold ${total > WINDOW ? 'text-red-700 dark:text-red-400' : ''}`}
            >
                {total > WINDOW
                    ? l(
                          'Too much! Tokens that do not fit:',
                          'יותר מדי! טוקנים שלא נכנסים:'
                      )
                    : l('Still free:', 'עדיין פנוי:')}{' '}
                {Math.abs(WINDOW - total).toLocaleString('en')}
                {total <= WINDOW && ` (${percent(1 - total / WINDOW)})`}
            </p>
            <div className="space-y-4">
                {names.map((name, i) => (
                    <div key={name} className="flex items-end gap-3">
                        <span
                            aria-hidden="true"
                            className={`mb-1 h-4 w-4 shrink-0 rounded ${COLORS[i]}`}
                        />
                        <div className="flex-1">
                            <Slider
                                label={name}
                                value={sizes[i]}
                                min={0}
                                max={24000}
                                step={500}
                                format={(v) => v.toLocaleString('en')}
                                onChange={(v) =>
                                    setSizes(
                                        sizes.map((s, j) => (i === j ? v : s))
                                    )
                                }
                            />
                        </div>
                    </div>
                ))}
            </div>
        </Frame>
    );
};

export default ContextBudget;
