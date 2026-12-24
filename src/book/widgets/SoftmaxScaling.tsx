import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, softmax } from '../math';
import { Bar, Choice, Frame, Slider } from './kit';

/** Fixed draws from a standard normal distribution. */
const DRAWS = [0.3, -1.1, 0.8, 1.4, -0.4, 0.1];

const SoftmaxScaling = () => {
    const { l } = useLocalized();
    const [power, setPower] = useState(6);
    const [scaling, setScaling] = useState<'without' | 'with'>('without');
    const dimension = 2 ** power;
    const scores = DRAWS.map((draw) => draw * Math.sqrt(dimension));
    const used =
        scaling === 'with'
            ? scores.map((score) => score / Math.sqrt(dimension))
            : scores;
    const weights = softmax(used);

    return (
        <Frame
            title={l('Dimension against softmax', 'ממד מול softmax')}
            hint={l(
                'Increase the dimension without scaling, then switch scaling on.',
                'הגדילו את הממד בלי כיווץ, ואז הפעילו את הכיווץ.'
            )}
        >
            <div className="mb-4 grid items-end gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Dimension d', 'ממד d')}
                    value={power}
                    min={0}
                    max={10}
                    format={(p) => String(2 ** p)}
                    onChange={setPower}
                />
                <Choice
                    label={l('Scaling', 'כיווץ')}
                    value={scaling}
                    onChange={setScaling}
                    options={[
                        {
                            value: 'without',
                            label: l('No scaling', 'בלי כיווץ'),
                        },
                        {
                            value: 'with',
                            label: l('Divide by √d', 'חלוקה ב-\u200e√d'),
                        },
                    ]}
                />
            </div>
            <div className="space-y-2">
                {weights.map((weight, i) => (
                    <Bar
                        key={i}
                        label={`${l('Token', 'טוקן')} ${i + 1} (\u200e${used[i].toFixed(1)})`}
                        fraction={weight}
                        value={percent(weight, 1)}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default SoftmaxScaling;
