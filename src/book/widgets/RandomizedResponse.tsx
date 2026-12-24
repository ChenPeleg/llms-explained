import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, seededRandom } from '../math';
import { Bar, Button, Frame, Slider } from './kit';

const SIZES = [20, 100, 500, 2000, 10000];

const RandomizedResponse = () => {
    const { l } = useLocalized();
    const [truth, setTruth] = useState(0.3);
    const [size, setSize] = useState(2);
    const [seed, setSeed] = useState(1);
    const people = SIZES[size];
    const random = seededRandom(seed);
    let yes = 0;
    for (let i = 0; i < people; i++) {
        const honest = random() < 0.5;
        if (honest ? random() < truth : random() < 0.5) yes++;
    }
    const share = yes / people;
    const estimate = Math.min(1, Math.max(0, (share - 0.25) / 0.5));
    // How often a "yes" really means yes.
    const meaning = (0.5 * truth + 0.25 * truth) / (0.5 * truth + 0.25);

    return (
        <Frame
            title={l('A survey with coins', 'סקר עם מטבעות')}
            hint={l(
                'You set the truth. The survey sees only the answers.',
                'אתם קובעים את האמת. הסקר רואה רק את התשובות.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l(
                        'Share for whom "yes" is true',
                        'השיעור שעבורם "כן" הוא האמת'
                    )}
                    value={truth}
                    min={0}
                    max={1}
                    step={0.05}
                    format={(v) => percent(v)}
                    onChange={setTruth}
                />
                <Slider
                    label={l('People asked', 'אנשים שנשאלו')}
                    value={size}
                    min={0}
                    max={SIZES.length - 1}
                    format={(v) => SIZES[v].toLocaleString('en')}
                    onChange={setSize}
                />
            </div>
            <div className="mb-4 space-y-2" aria-live="polite">
                <Bar
                    label={l('Said "yes"', 'אמרו "כן"')}
                    fraction={share}
                    value={percent(share, 1)}
                />
                <Bar
                    label={l('Estimated truth', 'אומדן האמת')}
                    fraction={estimate}
                    value={percent(estimate, 1)}
                />
            </div>
            <p className="mb-4 text-sm">
                {l(
                    'If a certain person said "yes", it is true with a probability of',
                    'אם אדם מסוים אמר "כן", זה נכון בהסתברות של'
                )}{' '}
                <strong>{percent(meaning)}</strong>
            </p>
            <Button onClick={() => setSeed(seed + 1)}>
                {l('Ask again', 'לשאול שוב')}
            </Button>
        </Frame>
    );
};

export default RandomizedResponse;
