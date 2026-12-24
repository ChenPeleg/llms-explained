import { useMemo, useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { bestOfMany } from '../verifier';
import { Bar, Frame, Slider } from './kit';

const COUNTS = [1, 2, 5, 10, 20, 50, 100];

const VerifierPick = () => {
    const { l } = useLocalized();
    const [chance, setChance] = useState(0.2);
    const [skill, setSkill] = useState(2);
    const results = useMemo(
        () => COUNTS.map((n) => bestOfMany(chance, n, skill)),
        [chance, skill]
    );

    return (
        <Frame
            title={l('Write many, choose one', 'לכתוב הרבה, לבחור אחד')}
            hint={l(
                'Simulated on 1,500 tasks. The verifier gives each attempt a mark.',
                'סימולציה על 1,500 משימות. המאמת נותן ציון לכל ניסיון.'
            )}
        >
            <div className="mb-5 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('A single attempt is right', 'ניסיון בודד נכון')}
                    value={chance}
                    min={0}
                    max={1}
                    step={0.05}
                    format={(v) => percent(v)}
                    onChange={setChance}
                />
                <Slider
                    label={l('Skill of the verifier', 'כישרון המאמת')}
                    value={skill}
                    min={0}
                    max={6}
                    step={0.5}
                    format={(v) => (v === 0 ? l('none', 'אין') : v.toFixed(1))}
                    onChange={setSkill}
                />
            </div>
            <p className="mb-2 text-sm font-semibold">
                {l(
                    'Solved with this many attempts',
                    'נפתרו עם מספר כזה של ניסיונות'
                )}
            </p>
            <div className="space-y-2" aria-live="polite">
                {COUNTS.map((n, i) => (
                    <Bar
                        key={n}
                        label={String(n)}
                        fraction={results[i]}
                        value={percent(results[i])}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default VerifierPick;
