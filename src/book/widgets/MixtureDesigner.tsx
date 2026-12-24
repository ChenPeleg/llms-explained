import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Frame, Slider } from './kit';

/** Toy sizes in billions of tokens. */
const SIZES = [5000, 300, 60, 200, 5];

const MixtureDesigner = () => {
    const { l } = useLocalized();
    const [weights, setWeights] = useState([6, 2, 1, 2, 1]);
    const [budget, setBudget] = useState(1000);
    const total = weights.reduce((a, b) => a + b, 0) || 1;
    const names = [
        l('Web pages', 'דפי אינטרנט'),
        l('Books', 'ספרים'),
        l('Science', 'מדע'),
        l('Code', 'קוד'),
        l('Encyclopedia', 'אנציקלופדיה'),
    ];

    return (
        <Frame
            title={l('Write your own recipe', 'כתבו מתכון משלכם')}
            hint={l(
                'Toy sizes. A source that is read more than four times is marked.',
                'גדלים לדוגמה. מקור שנקרא יותר מארבע פעמים מסומן.'
            )}
        >
            <Slider
                label={l(
                    'Tokens for training, in billions',
                    'טוקנים לאימון, במיליארדים'
                )}
                value={budget}
                min={100}
                max={10000}
                step={100}
                format={(value) => value.toLocaleString('en')}
                onChange={setBudget}
            />
            <ul className="mt-5 space-y-4">
                {names.map((name, i) => {
                    const share = weights[i] / total;
                    const reads = (share * budget) / SIZES[i];
                    return (
                        <li key={name}>
                            <Slider
                                label={`${name} (${SIZES[i].toLocaleString('en')}B)`}
                                value={weights[i]}
                                min={0}
                                max={10}
                                format={() => percent(share)}
                                onChange={(value) =>
                                    setWeights(
                                        weights.map((w, j) =>
                                            i === j ? value : w
                                        )
                                    )
                                }
                            />
                            <p
                                className={`mt-1 text-sm ${reads > 4 ? 'font-semibold text-red-700 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'}`}
                            >
                                {l('Read', 'נקרא')}{' '}
                                <bdi>×{reads.toFixed(reads < 10 ? 2 : 0)}</bdi>
                                {reads > 4 &&
                                    ` – ${l('too many repetitions', 'יותר מדי חזרות')}`}
                            </p>
                        </li>
                    );
                })}
            </ul>
        </Frame>
    );
};

export default MixtureDesigner;
