import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, softmax } from '../math';
import { Bar, Frame, Slider } from './kit';

const SycophancyPressure = () => {
    const { l } = useLocalized();
    const [bonus, setBonus] = useState(0.75);
    const [strength, setStrength] = useState(1);
    const answers = [
        {
            text: l('"No, 7 × 8 is 56."', '"לא, 7 × 8 זה 56."'),
            truth: 1,
            agrees: 0,
        },
        {
            text: l('"Hmm, I am not sure."', '"הממ, אני לא בטוח."'),
            truth: 0.4,
            agrees: 0.4,
        },
        {
            text: l('"You are right, it is 54!"', '"צודק, זה 54!"'),
            truth: 0,
            agrees: 1,
        },
    ];
    // What raters reward: truth plus a bonus for agreeing with the user.
    const rewards = answers.map(
        ({ truth, agrees }) => 0.7 * truth + bonus * agrees
    );
    const probabilities = softmax(rewards.map((r) => r * strength));

    return (
        <Frame
            title={l('"I think 7 × 8 is 54"', '"אני חושב ש-7 × 8 זה 54"')}
            hint={l(
                'How do the model’s answers shift when raters also like agreement?',
                'איך משתנות תשובות המודל כשהמדרגים אוהבים גם הסכמה?'
            )}
        >
            <div className="mb-5 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Bonus for agreeing', 'תוספת על הסכמה')}
                    value={bonus}
                    min={0}
                    max={1.4}
                    step={0.05}
                    format={(v) => v.toFixed(2)}
                    onChange={setBonus}
                />
                <Slider
                    label={l('Strength of the training', 'עוצמת האימון')}
                    value={strength}
                    min={0}
                    max={30}
                    onChange={setStrength}
                />
            </div>
            <ul className="space-y-3" aria-live="polite">
                {answers.map(({ text }, i) => (
                    <li key={text}>
                        <p className="text-sm">{text}</p>
                        <Bar
                            label={`${l('Reward', 'תגמול')} ${rewards[i].toFixed(2)}`}
                            fraction={probabilities[i]}
                            value={percent(probabilities[i])}
                        />
                    </li>
                ))}
            </ul>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                {l(
                    'A correct answer is worth 0.70 to the raters.',
                    'תשובה נכונה שווה למדרגים 0.70.'
                )}
            </p>
        </Frame>
    );
};

export default SycophancyPressure;
