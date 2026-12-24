import { useState } from 'react';
import { useLocalized } from '../localized';
import { dot } from '../math';
import { roundWithCompensation } from '../quantize';
import { Choice, Frame, Slider, Stat } from './kit';

const WEIGHTS = [0.42, -0.17, 0.33, 0.08];
const STEP = 0.2;

const ErrorCompensation = () => {
    const { l } = useLocalized();
    const [mode, setMode] = useState<'plain' | 'smart'>('plain');
    const [inputs, setInputs] = useState([2, -1, 3, 1]);
    const rounded =
        mode === 'plain'
            ? WEIGHTS.map((w) => Math.round(w / STEP) * STEP)
            : roundWithCompensation(WEIGHTS, inputs, STEP);
    const exact = dot(WEIGHTS, inputs);
    const result = dot(rounded, inputs);
    const cells = 'px-2 py-1 text-center font-mono';

    return (
        <Frame
            title={l('Four weights and one result', 'ארבעה משקלים ותוצאה אחת')}
            hint={l(
                'Only multiples of 0.2 are permitted. Change the typical inputs.',
                'מותרות רק כפולות של 0.2. שנו את הקלטים האופייניים.'
            )}
        >
            <Choice
                label={l('Method', 'שיטה')}
                value={mode}
                onChange={setMode}
                options={[
                    { value: 'plain', label: l('Simply round', 'פשוט לעגל') },
                    { value: 'smart', label: l('Compensate', 'לפצות') },
                ]}
            />
            <div className="my-4 grid gap-4 sm:grid-cols-2">
                {inputs.map((input, i) => (
                    <Slider
                        key={i}
                        label={`${l('Input', 'קלט')} ${i + 1}`}
                        value={input}
                        min={-3}
                        max={3}
                        step={0.5}
                        format={(v) => `\u200e${v}`}
                        onChange={(v) =>
                            setInputs(inputs.map((x, j) => (i === j ? v : x)))
                        }
                    />
                ))}
            </div>
            <div className="mb-4 overflow-x-auto">
                <table className="w-full text-sm">
                    <tbody>
                        <tr>
                            <th scope="row" className="text-start">
                                {l('Original', 'מקור')}
                            </th>
                            {WEIGHTS.map((w, i) => (
                                <td key={i} dir="ltr" className={cells}>
                                    {w.toFixed(2)}
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <th scope="row" className="text-start">
                                {l('Rounded', 'מעוגל')}
                            </th>
                            {rounded.map((w, i) => (
                                <td
                                    key={i}
                                    dir="ltr"
                                    className={`${cells} font-bold text-blue-700 dark:text-blue-300`}
                                >
                                    {(w || 0).toFixed(2)}
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="grid grid-cols-3 gap-2" aria-live="polite">
                <Stat
                    label={l('Exact result', 'תוצאה מדויקת')}
                    value={`\u200e${exact.toFixed(2)}`}
                />
                <Stat
                    label={l('With rounding', 'עם עיגול')}
                    value={`\u200e${result.toFixed(2)}`}
                />
                <Stat
                    label={l('Error', 'שגיאה')}
                    value={Math.abs(exact - result).toFixed(2)}
                />
            </div>
        </Frame>
    );
};

export default ErrorCompensation;
