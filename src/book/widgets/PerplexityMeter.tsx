import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, sum } from '../math';
import { Frame, Slider, Stat } from './kit';

const CHANCES = [
    0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1,
];

const PerplexityMeter = () => {
    const { l } = useLocalized();
    const [chosen, setChosen] = useState([5, 3, 9, 11, 7]);
    const words = l(
        'We drink coffee every morning',
        'אנחנו שותים קפה בכל בוקר'
    ).split(' ');
    const loss = -sum(chosen.map((i) => Math.log(CHANCES[i]))) / chosen.length;

    return (
        <Frame
            title={l('How surprised is the model?', 'כמה המודל מופתע?')}
            hint={l(
                'Set the probability that the model gave to each word that really came.',
                'קבעו את ההסתברות שהמודל נתן לכל מילה שבאמת הופיעה.'
            )}
        >
            <div className="mb-5 space-y-4">
                {words.map((word, i) => (
                    <Slider
                        key={word}
                        label={word}
                        value={chosen[i]}
                        min={0}
                        max={CHANCES.length - 1}
                        format={(v) => percent(CHANCES[v])}
                        onChange={(v) =>
                            setChosen(chosen.map((c, j) => (i === j ? v : c)))
                        }
                    />
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Average loss', 'הפסד ממוצע')}
                    value={Math.abs(loss).toFixed(2)}
                />
                <Stat label="Perplexity" value={Math.exp(loss).toFixed(2)} />
            </div>
        </Frame>
    );
};

export default PerplexityMeter;
