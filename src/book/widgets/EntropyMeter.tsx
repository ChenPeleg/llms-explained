import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Button, Frame, Slider, Stat } from './kit';

const EntropyMeter = () => {
    const { l } = useLocalized();
    const [weights, setWeights] = useState([5, 3, 1, 1]);
    const total = weights.reduce((a, b) => a + b, 0) || 1;
    const probabilities = weights.map((w) => w / total);
    const entropy = probabilities.reduce(
        (sum, p) => (p > 0 ? sum - p * Math.log2(p) : sum),
        0
    );
    const names = [
        l('sunny', 'שמשי'),
        l('cloudy', 'מעונן'),
        l('rainy', 'גשום'),
        l('snowy', 'מושלג'),
    ];

    return (
        <Frame
            title={l(
                'How uncertain is the weather?',
                'כמה מזג האוויר לא ודאי?'
            )}
            hint={l(
                'Set the weights. They are rescaled so that they add up to 100%.',
                'קבעו את המשקלים. הם מכווננים כך שיסתכמו ל-100%.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                <Button onClick={() => setWeights([10, 0, 0, 0])}>
                    {l('Certain', 'ודאי')}
                </Button>
                <Button onClick={() => setWeights([5, 5, 0, 0])}>
                    {l('A coin toss', 'הטלת מטבע')}
                </Button>
                <Button onClick={() => setWeights([5, 5, 5, 5])}>
                    {l('All equal', 'הכול שווה')}
                </Button>
            </div>
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                {names.map((name, i) => (
                    <Slider
                        key={name}
                        label={name}
                        value={weights[i]}
                        min={0}
                        max={10}
                        format={() => percent(probabilities[i])}
                        onChange={(value) =>
                            setWeights(
                                weights.map((w, j) => (i === j ? value : w))
                            )
                        }
                    />
                ))}
            </div>
            <div className="mb-4 h-5 overflow-hidden rounded bg-gray-200 dark:bg-gray-700">
                <div
                    className="h-full bg-blue-500"
                    style={{ width: `${(entropy / 2) * 100}%` }}
                />
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l(
                        'Entropy in bits (at most 2)',
                        'אנטרופיה בביטים (לכל היותר 2)'
                    )}
                    value={entropy.toFixed(2)}
                />
                <Stat
                    label={l(
                        'As uncertain as this many equal options',
                        'כמו התלבטות בין כל כך הרבה אפשרויות שוות'
                    )}
                    value={(2 ** entropy).toFixed(1)}
                />
            </div>
        </Frame>
    );
};

export default EntropyMeter;
