import { useState } from 'react';
import { useLocalized } from '../localized';
import { Bar, Frame, Slider, Stat } from './kit';

const DpoExplorer = () => {
    const { l } = useLocalized();
    const [preferred, setPreferred] = useState(0);
    const [rejected, setRejected] = useState(0);
    const [beta, setBeta] = useState(0.5);
    const margin = beta * (preferred - rejected);
    const loss = Math.log(1 + Math.exp(-margin));
    const signed = (value: number) =>
        `${value > 0 ? '+' : ''}${value.toFixed(1)}`;
    const times = (value: number) => {
        const ratio = Math.exp(value);
        return `×${ratio >= 10 ? ratio.toFixed(0) : ratio.toPrecision(2)}`;
    };

    return (
        <Frame
            title={l('Pull the two answers apart', 'להרחיק בין שתי התשובות')}
            hint={l(
                'Change the log-probability of each answer relative to the starting model.',
                'שנו את לוג ההסתברות של כל תשובה ביחס למודל ההתחלה.'
            )}
        >
            <div className="space-y-4">
                <Slider
                    label={l('Preferred answer', 'התשובה המועדפת')}
                    value={preferred}
                    min={-5}
                    max={5}
                    step={0.1}
                    format={signed}
                    onChange={setPreferred}
                />
                <Slider
                    label={l('Rejected answer', 'התשובה שנדחתה')}
                    value={rejected}
                    min={-5}
                    max={5}
                    step={0.1}
                    format={signed}
                    onChange={setRejected}
                />
                <Slider
                    label={l('Strength β', 'עוצמה β')}
                    value={beta}
                    min={0.1}
                    max={2}
                    step={0.1}
                    format={(v) => v.toFixed(1)}
                    onChange={setBeta}
                />
            </div>
            <div className="my-4 space-y-2">
                <Bar
                    label={l('Preferred: likelihood', 'מועדפת: סבירות')}
                    fraction={Math.min(
                        1,
                        Math.exp(preferred) / Math.exp(5) + 0.01
                    )}
                    value={times(preferred)}
                />
                <Bar
                    label={l('Rejected: likelihood', 'נדחתה: סבירות')}
                    fraction={Math.min(
                        1,
                        Math.exp(rejected) / Math.exp(5) + 0.01
                    )}
                    value={times(rejected)}
                />
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l(
                        'Difference in hidden reward',
                        'הפרש התגמול החבוי'
                    )}
                    value={signed(margin)}
                />
                <Stat
                    label={l('DPO loss', 'הפסד DPO')}
                    value={loss.toFixed(3)}
                />
            </div>
            {preferred < 0 && margin > 0 && (
                <p className="mt-3 text-sm font-medium text-amber-800 dark:text-amber-300">
                    {l(
                        'The loss is falling although the preferred answer has become less likely.',
                        'ההפסד יורד אף על פי שהתשובה המועדפת נעשתה פחות סבירה.'
                    )}
                </p>
            )}
        </Frame>
    );
};

export default DpoExplorer;
