import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { majorityAccuracy } from '../scaling';
import { Bar, Frame, Slider } from './kit';

const COUNTS = [1, 3, 5, 11, 25, 51, 101];
const atLeastOne = (p: number, n: number) => 1 - (1 - p) ** n;

const ManyAttempts = () => {
    const { l } = useLocalized();
    const [p, setP] = useState(0.4);
    const columns = [
        { title: l('Majority vote', 'הצבעת רוב'), f: majorityAccuracy },
        { title: l('Reliable check', 'בדיקה אמינה'), f: atLeastOne },
    ];

    return (
        <Frame
            title={l('One answer or a hundred?', 'תשובה אחת או מאה?')}
            hint={l(
                'Assumes independent attempts and, for the vote, only one possible wrong answer: the hardest case.',
                'בהנחה שהניסיונות בלתי תלויים, ובהצבעה יש רק תשובה שגויה אפשרית אחת: המקרה הקשה ביותר.'
            )}
        >
            <Slider
                label={l(
                    'Chance that a single attempt is right',
                    'הסיכוי שניסיון בודד נכון'
                )}
                value={p}
                min={0.01}
                max={0.95}
                step={0.01}
                format={(value) => percent(value)}
                onChange={setP}
            />
            <div className="mt-4 grid gap-6 sm:grid-cols-2" aria-live="polite">
                {columns.map(({ title, f }) => (
                    <div key={title} className="space-y-1.5">
                        <p className="text-sm font-semibold">{title}</p>
                        {COUNTS.map((n) => (
                            <Bar
                                key={n}
                                label={`${n}`}
                                fraction={f(p, n)}
                                value={percent(f(p, n))}
                            />
                        ))}
                    </div>
                ))}
            </div>
            <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">
                {l(
                    'The number at the side: how many attempts.',
                    'המספר בצד: כמה ניסיונות.'
                )}
            </p>
        </Frame>
    );
};

export default ManyAttempts;
