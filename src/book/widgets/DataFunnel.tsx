import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Frame, Slider } from './kit';

const DataFunnel = () => {
    const { l } = useLocalized();
    const [kept, setKept] = useState([0.5, 0.4, 0.5, 0.6]);
    const steps = [
        l('Wanted languages', 'שפות רצויות'),
        l('Simple rules', 'כללים פשוטים'),
        l('Quality model', 'מודל איכות'),
        l('Without duplicates', 'בלי כפילויות'),
    ];
    const remaining = kept.map((_, i) =>
        kept.slice(0, i + 1).reduce((a, b) => a * b, 1)
    );

    return (
        <Frame
            title={l(
                'What remains of 100 trillion tokens?',
                'מה נשאר מ-100 טריליון טוקנים?'
            )}
            hint={l(
                'Set how much each step lets through. The starting values are only an illustration.',
                'קבעו כמה כל שלב מעביר. ערכי ההתחלה הם רק להמחשה.'
            )}
        >
            <div className="mb-5 grid gap-4 sm:grid-cols-2">
                {steps.map((name, i) => (
                    <Slider
                        key={name}
                        label={name}
                        value={kept[i]}
                        min={0.05}
                        max={1}
                        step={0.05}
                        format={(value) => percent(value)}
                        onChange={(value) =>
                            setKept(kept.map((k, j) => (i === j ? value : k)))
                        }
                    />
                ))}
            </div>
            <div className="space-y-2" aria-live="polite">
                <Bar label={l('Collected', 'נאסף')} fraction={1} value="100T" />
                {steps.map((name, i) => (
                    <Bar
                        key={name}
                        label={name}
                        fraction={remaining[i]}
                        value={`${(remaining[i] * 100).toFixed(1)}T`}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default DataFunnel;
