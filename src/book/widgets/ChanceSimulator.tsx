import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, seededRandom } from '../math';
import { Button, Frame, Slider, Stat } from './kit';

const COUNTS = [25, 50, 100, 200, 400, 1000, 2000];
const RUNS = 200;

const ChanceSimulator = () => {
    const { l } = useLocalized();
    const [a, setA] = useState(0.75);
    const [b, setB] = useState(0.75);
    const [size, setSize] = useState(2);
    const [seed, setSeed] = useState(1);
    const questions = COUNTS[size];

    const random = seededRandom(seed);
    const exam = (ability: number) => {
        let correct = 0;
        for (let i = 0; i < questions; i++) if (random() < ability) correct++;
        return correct / questions;
    };
    const runs = Array.from({ length: RUNS }, () => [exam(a), exam(b)]);
    const aWins = runs.filter(([x, y]) => x > y).length / RUNS;
    const bWins = runs.filter(([x, y]) => y > x).length / RUNS;
    const position = (score: number) => (score - 0.4) * (100 / 0.6);

    return (
        <Frame
            title={l('Repeat the exam 200 times', 'לחזור על הבחינה 200 פעם')}
            hint={l(
                'You know the true ability here. In reality, you see only a single dot.',
                'כאן אתם יודעים את היכולת האמיתית. במציאות רואים רק נקודה אחת.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l(
                        'True ability of model A',
                        'היכולת האמיתית של מודל A'
                    )}
                    value={a}
                    min={0.5}
                    max={0.95}
                    step={0.01}
                    format={(v) => percent(v)}
                    onChange={setA}
                />
                <Slider
                    label={l(
                        'True ability of model B',
                        'היכולת האמיתית של מודל B'
                    )}
                    value={b}
                    min={0.5}
                    max={0.95}
                    step={0.01}
                    format={(v) => percent(v)}
                    onChange={setB}
                />
                <Slider
                    label={l('Questions in the exam', 'שאלות בבחינה')}
                    value={size}
                    min={0}
                    max={COUNTS.length - 1}
                    format={(v) => COUNTS[v].toLocaleString('en')}
                    onChange={setSize}
                />
                <div className="self-end">
                    <Button onClick={() => setSeed(seed + 1)}>
                        {l('Repeat', 'לחזור')}
                    </Button>
                </div>
            </div>
            <svg
                viewBox="0 0 100 26"
                className="mb-4 w-full"
                role="img"
                aria-label={l(
                    'Results of both models from 40% to 100%',
                    'תוצאות שני המודלים מ-40% עד 100%'
                )}
            >
                {runs.map((scores, i) =>
                    scores.map((score, m) => (
                        <circle
                            key={`${i}-${m}`}
                            cx={position(score)}
                            cy={(m ? 14 : 2) + ((i * 7) % 11) * 0.6}
                            r={0.6}
                            className={m ? 'fill-amber-500' : 'fill-blue-500'}
                            opacity={0.5}
                        />
                    ))
                )}
                {[0.4, 0.6, 0.8, 1].map((mark) => (
                    <text
                        key={mark}
                        x={position(mark)}
                        y={25.5}
                        fontSize={2.4}
                        textAnchor={
                            mark === 0.4
                                ? 'start'
                                : mark === 1
                                  ? 'end'
                                  : 'middle'
                        }
                        className="fill-gray-600 dark:fill-gray-400"
                    >
                        {percent(mark)}
                    </text>
                ))}
            </svg>
            <div className="grid grid-cols-3 gap-2" aria-live="polite">
                <Stat
                    label={l('A wins (blue)', 'A מנצח (כחול)')}
                    value={percent(aWins)}
                />
                <Stat
                    label={l('Draw', 'תיקו')}
                    value={percent(1 - aWins - bWins)}
                />
                <Stat
                    label={l('B wins (orange)', 'B מנצח (כתום)')}
                    value={percent(bWins)}
                />
            </div>
        </Frame>
    );
};

export default ChanceSimulator;
