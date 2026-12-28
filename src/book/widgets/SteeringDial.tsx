import { useState } from 'react';
import { steer } from '../interpretability';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Frame, Slider } from './kit';

/** Invented scores: how well a word fits, and how much it lies on "love". */
const WORDS: [string, number, number][] = [
    ['busy', 2, 0],
    ['nice', 1.4, 0.5],
    ['long', 1.2, -0.1],
    ['wonderful', 0.3, 1],
    ['boring', 0.6, -0.6],
    ['terrible', 0.1, -1],
    ['love', -4, 1.8],
    ['hate', -4, -1.8],
];

const SteeringDial = () => {
    const { l } = useLocalized();
    const [strength, setStrength] = useState(0);
    const chances = steer(
        WORDS.map(([, base]) => base),
        WORDS.map(([, , pull]) => pull),
        strength
    );
    const best = WORDS[chances.indexOf(Math.max(...chances))][0];
    const broken = best === 'love' || best === 'hate';

    return (
        <Frame
            title={l('Turn the mood', 'לסובב את מצב הרוח')}
            hint={l(
                'Invented numbers. The next word after "My day was" is being chosen.',
                'מספרים מומצאים. בוחרים את המילה הבאה אחרי "My day was".'
            )}
        >
            <Slider
                label={l('From "Hate" to "Love"', 'מ-"Hate" ל-"Love"')}
                value={strength}
                min={-10}
                max={10}
                step={0.5}
                format={(v) => (v > 0 ? `+${v}` : String(v))}
                onChange={setStrength}
            />
            <p
                dir="ltr"
                className="my-4 rounded bg-gray-50 p-3 font-mono text-sm dark:bg-gray-900/40"
                aria-live="polite"
            >
                My day was{' '}
                <strong>{broken ? `${best} ${best} ${best}` : best}</strong>
                {broken ? ' …' : '.'}
            </p>
            <div className="space-y-2" dir="ltr">
                {WORDS.map(([word], i) => (
                    <Bar
                        key={word}
                        label={word}
                        fraction={chances[i]}
                        value={percent(chances[i])}
                    />
                ))}
            </div>
            <p className="mt-4 text-sm" aria-live="polite">
                {broken
                    ? l(
                          'Too strong: the vector drowns out the sentence.',
                          'חזק מדי: הווקטור מחריש את המשפט.'
                      )
                    : l(
                          'The word still fits the sentence.',
                          'המילה עדיין מתאימה למשפט.'
                      )}
            </p>
        </Frame>
    );
};

export default SteeringDial;
