import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Frame, Slider } from './kit';

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

const JudgeBias = () => {
    const { l } = useLocalized();
    const [quality, setQuality] = useState(0);
    const [bias, setBias] = useState(1);
    const first = sigmoid(quality + bias);
    const second = sigmoid(quality - bias);
    // Asked in both orders: only agreeing verdicts count as a win.
    const aWins = first * second;
    const bWins = (1 - first) * (1 - second);

    return (
        <Frame
            title={l('Does the order matter?', 'האם הסדר משנה?')}
            hint={l(
                'A simulated judge compares answers A and B.',
                'שופט מדומה משווה בין תשובות A ו-B.'
            )}
        >
            <div className="mb-5 space-y-4">
                <Slider
                    label={l(
                        'How much better is A really?',
                        'כמה A באמת טובה יותר?'
                    )}
                    value={quality}
                    min={-2}
                    max={2}
                    step={0.25}
                    format={(v) => `\u200e${v > 0 ? '+' : ''}${v}`}
                    onChange={setQuality}
                />
                <Slider
                    label={l(
                        'Preference for the first answer',
                        'העדפה לתשובה הראשונה'
                    )}
                    value={bias}
                    min={0}
                    max={2}
                    step={0.25}
                    onChange={setBias}
                />
            </div>
            <div className="space-y-2" aria-live="polite">
                <p className="text-sm font-semibold">
                    {l('Asked once: A is chosen', 'שואלים פעם אחת: A נבחרת')}
                </p>
                <Bar
                    label={l('A comes first', 'A מופיעה ראשונה')}
                    fraction={first}
                    value={percent(first)}
                />
                <Bar
                    label={l('B comes first', 'B מופיעה ראשונה')}
                    fraction={second}
                    value={percent(second)}
                />
                <p className="pt-2 text-sm font-semibold">
                    {l('Asked in both orders', 'שואלים בשני הסדרים')}
                </p>
                <Bar
                    label={l('A wins', 'A מנצחת')}
                    fraction={aWins}
                    value={percent(aWins)}
                />
                <Bar
                    label={l('Draw', 'תיקו')}
                    fraction={1 - aWins - bWins}
                    value={percent(1 - aWins - bWins)}
                    muted
                />
                <Bar
                    label={l('B wins', 'B מנצחת')}
                    fraction={bWins}
                    value={percent(bWins)}
                />
            </div>
        </Frame>
    );
};

export default JudgeBias;
