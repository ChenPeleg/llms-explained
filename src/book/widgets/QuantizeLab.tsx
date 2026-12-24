import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, seededRandom } from '../math';
import { quantize, relativeError } from '../quantize';
import { Choice, Frame, Slider, Stat } from './kit';

const COUNT = 2048;
const RANGE = 0.32;
const BINS = 64;

const random = seededRandom(3);
/** Bell-shaped toy weights, similar to those of a real layer. */
const WEIGHTS = Array.from(
    { length: COUNT },
    () =>
        0.08 *
        Math.sqrt(-2 * Math.log(1 - random())) *
        Math.cos(2 * Math.PI * random())
);

const histogram = (values: number[]) => {
    const bins = Array<number>(BINS).fill(0);
    for (const value of values) {
        const bin = Math.floor(((value + RANGE) / (2 * RANGE)) * BINS);
        if (bin >= 0 && bin < BINS) bins[bin]++;
    }
    return bins;
};

const QuantizeLab = () => {
    const { l } = useLocalized();
    const [bits, setBits] = useState(4);
    const [outlier, setOutlier] = useState<'no' | 'yes'>('no');
    const [group, setGroup] = useState<'all' | 'small'>('all');
    const weights = outlier === 'yes' ? [2.5, ...WEIGHTS.slice(1)] : WEIGHTS;
    const rounded = quantize(weights, bits, group === 'all' ? COUNT : 32);
    // The outlier itself would hide the damage done to all the others.
    const error = relativeError(weights.slice(1), rounded.slice(1));
    const charts = [
        { name: l('Before', 'לפני'), bins: histogram(weights) },
        { name: l('After rounding', 'אחרי העיגול'), bins: histogram(rounded) },
    ];

    return (
        <Frame
            title={l('Round 2,048 weights', 'עיגול של 2,048 משקלים')}
            hint={l(
                'Toy weights between −0.32 and 0.32. The height shows how many lie there.',
                'משקלים לדוגמה בין \u200e−0.32 ל-0.32. הגובה מראה כמה נמצאים שם.'
            )}
        >
            <Slider
                label={l('Bits per weight', 'ביטים לכל משקל')}
                value={bits}
                min={2}
                max={8}
                onChange={setBits}
            />
            <div className="my-4 flex flex-wrap gap-4">
                <Choice
                    label={l('Outlier', 'חריג')}
                    value={outlier}
                    onChange={setOutlier}
                    options={[
                        { value: 'no', label: l('No outlier', 'בלי חריג') },
                        {
                            value: 'yes',
                            label: l('One weight of 2.5', 'משקל אחד של 2.5'),
                        },
                    ]}
                />
                <Choice
                    label={l('Step size', 'גודל צעד')}
                    value={group}
                    onChange={setGroup}
                    options={[
                        { value: 'all', label: l('One for all', 'אחד לכולם') },
                        {
                            value: 'small',
                            label: l('One per 32 weights', 'אחד לכל 32 משקלים'),
                        },
                    ]}
                />
            </div>
            {charts.map(({ name, bins }) => (
                <div key={name} className="mb-3">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        {name}
                    </p>
                    <svg
                        viewBox={`0 0 ${BINS} 20`}
                        preserveAspectRatio="none"
                        className="h-20 w-full border-b border-gray-300 dark:border-gray-600"
                        role="img"
                        aria-label={name}
                    >
                        {bins.map((count, i) => (
                            <rect
                                key={i}
                                x={i + 0.1}
                                width={0.8}
                                y={20 - (20 * count) / Math.max(...bins)}
                                height={(20 * count) / Math.max(...bins)}
                                className="fill-blue-500"
                            />
                        ))}
                    </svg>
                </div>
            ))}
            <div
                className="grid grid-cols-2 gap-2 sm:grid-cols-3"
                aria-live="polite"
            >
                <Stat
                    label={l('Permitted values', 'ערכים מותרים')}
                    value={String(2 ** bits - 1)}
                />
                <Stat
                    label={l(
                        'Error, relative to the weights',
                        'שגיאה ביחס למשקלים'
                    )}
                    value={percent(error, 1)}
                />
                <Stat
                    label={l('An 8B model needs', 'מודל 8B צריך')}
                    value={`${bits} GB`}
                />
            </div>
        </Frame>
    );
};

export default QuantizeLab;
