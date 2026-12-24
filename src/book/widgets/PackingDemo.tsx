import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, seededRandom } from '../math';
import { packRows, padRows, wasted } from '../packing';
import { Button, Choice, Frame, Stat } from './kit';

const WIDTH = 2048;
const COLORS = [
    'bg-blue-500',
    'bg-amber-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-teal-500',
    'bg-rose-500',
];

const PackingDemo = () => {
    const { l } = useLocalized();
    const [mode, setMode] = useState<'pad' | 'pack'>('pad');
    const [seed, setSeed] = useState(6);
    const random = seededRandom(seed);
    // Many short texts and a few long ones, as on the web.
    const lengths = Array.from({ length: 9 }, () =>
        Math.round(120 * Math.exp(random() * 3))
    );
    const rows = (mode === 'pad' ? padRows : packRows)(lengths, WIDTH);

    return (
        <Frame
            title={l(
                'Nine texts, rows of 2,048 tokens',
                'תשעה טקסטים, שורות של 2,048 טוקנים'
            )}
            hint={l(
                'Each colour is one text. Grey means that the GPU calculates for nothing.',
                'כל צבע הוא טקסט אחד. אפור פירושו שה-GPU מחשב לשווא.'
            )}
        >
            <div className="mb-4 flex flex-wrap items-center gap-3">
                <Choice
                    label={l('Method', 'שיטה')}
                    value={mode}
                    onChange={setMode}
                    options={[
                        { value: 'pad', label: l('Padding', 'ריפוד') },
                        { value: 'pack', label: l('Packing', 'אריזה') },
                    ]}
                />
                <Button onClick={() => setSeed(seed + 1)}>
                    {l('Other texts', 'טקסטים אחרים')}
                </Button>
            </div>
            <div className="mb-4 space-y-1.5">
                {rows.map((row, i) => (
                    <div
                        key={i}
                        className="flex h-6 gap-px overflow-hidden rounded bg-gray-200 dark:bg-gray-700"
                    >
                        {row.map(({ text, length }, j) => (
                            <div
                                key={j}
                                className={COLORS[text % COLORS.length]}
                                style={{ width: `${(length / WIDTH) * 100}%` }}
                            />
                        ))}
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat label={l('Rows', 'שורות')} value={String(rows.length)} />
                <Stat
                    label={l('Wasted', 'מבוזבז')}
                    value={percent(wasted(rows, WIDTH))}
                />
            </div>
        </Frame>
    );
};

export default PackingDemo;
