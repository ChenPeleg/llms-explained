import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Choice, Frame, Slider } from './kit';

const SelectiveMemory = () => {
    const { l } = useLocalized();
    const [mode, setMode] = useState<'fixed' | 'selective'>('fixed');
    const [keep, setKeep] = useState(0.8);
    const words = l(
        'The door code is 7421 . By the way , the weather was lovely and we ate outside',
        'הקוד של הדלת הוא 7421 . אגב , מזג האוויר היה נעים מאוד ואכלנו ארוחה בחוץ'
    ).split(' ');
    const important = (word: string) =>
        /\d/.test(word) || word === 'code' || word === 'הקוד';
    /** How much of the state each word replaces. */
    const writes = words.map((word) =>
        mode === 'fixed' ? 1 - keep : important(word) ? 0.5 : 0.02
    );
    const traces = writes.map((write, i) =>
        writes.slice(i + 1).reduce((left, w) => left * (1 - w), write)
    );
    const code = traces[words.indexOf('7421')];

    return (
        <Frame
            title={l('What is left at the end?', 'מה נשאר בסוף?')}
            hint={l(
                'The bar shows how much of the final state comes from each word. A simplified model.',
                'העמודה מראה כמה מהמצב הסופי מגיע מכל מילה. מודל מפושט.'
            )}
        >
            <Choice
                label={l('Memory', 'זיכרון')}
                value={mode}
                onChange={setMode}
                options={[
                    { value: 'fixed', label: l('Fixed fading', 'דעיכה קבועה') },
                    { value: 'selective', label: l('Selective', 'סלקטיבי') },
                ]}
            />
            {mode === 'fixed' && (
                <div className="mt-4">
                    <Slider
                        label={l(
                            'Kept from step to step',
                            'מה שנשמר מצעד לצעד'
                        )}
                        value={keep}
                        min={0.5}
                        max={0.98}
                        step={0.02}
                        format={(v) => percent(v)}
                        onChange={setKeep}
                    />
                </div>
            )}
            <div className="my-4 space-y-1">
                {words.map((word, i) => (
                    <Bar
                        key={i}
                        label={word}
                        fraction={traces[i] / 0.5}
                        value={percent(traces[i], 1)}
                    />
                ))}
            </div>
            <p className="text-sm" aria-live="polite">
                {l(
                    'Share of the state that still belongs to the code',
                    'חלק המצב שעדיין שייך לקוד'
                )}
                : <strong>{percent(code, 1)}</strong>
            </p>
        </Frame>
    );
};

export default SelectiveMemory;
