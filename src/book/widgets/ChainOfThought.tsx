import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Choice, Frame } from './kit';

const ChainOfThought = () => {
    const { l } = useLocalized();
    const [mode, setMode] = useState<'direct' | 'chain'>('direct');
    const [step, setStep] = useState(0);
    const chain = [
        l(
            'There are 3 trays with 12 rolls each: 3 × 12 = 36 rolls.',
            'יש 3 מגשים עם 12 לחמניות בכל אחד: 3 × 12 = 36 לחמניות.'
        ),
        l(
            'In the morning, half are sold: 36 ÷ 2 = 18 remain.',
            'בבוקר נמכרות מחצית: 36 ÷ 2 = 18 נשארות.'
        ),
        l(
            'Then 5 more are given away: 18 − 5 = 13.',
            'אחר כך נותנים עוד 5: 18 − 5 = 13.'
        ),
        l('Answer: 13', 'תשובה: 13'),
    ];
    const lines =
        mode === 'direct'
            ? [l('Answer: 31', 'תשובה: 31')]
            : chain.slice(0, step);

    return (
        <Frame
            title={l('How many rolls are left?', 'כמה לחמניות נשארו?')}
            hint={l(
                'A prepared example of typical behaviour.',
                'דוגמה מוכנה להתנהגות אופיינית.'
            )}
        >
            <p className="mb-4 rounded-lg bg-gray-50 p-3 dark:bg-gray-900/40">
                {l(
                    'A baker has 3 trays with 12 rolls each. In the morning, half are sold, then 5 are given away. How many are left?',
                    'במאפייה יש 3 מגשים עם 12 לחמניות בכל אחד. בבוקר נמכרות מחצית, ואז נותנים 5 במתנה. כמה נשארו?'
                )}
            </p>
            <Choice
                label={l('Kind of answer', 'סוג התשובה')}
                value={mode}
                onChange={(value) => {
                    setMode(value);
                    setStep(1);
                }}
                options={[
                    { value: 'direct', label: l('At once', 'מיד') },
                    {
                        value: 'chain',
                        label: l('With intermediate steps', 'עם צעדי ביניים'),
                    },
                ]}
            />
            <ol className="my-4 min-h-28 space-y-2" aria-live="polite">
                {lines.map((line, i) => (
                    <li
                        key={line}
                        className={
                            mode === 'direct'
                                ? 'font-semibold text-red-700 dark:text-red-400'
                                : i === 3
                                  ? 'font-semibold text-green-700 dark:text-green-400'
                                  : ''
                        }
                    >
                        {line}
                    </li>
                ))}
                {mode === 'direct' && (
                    <li className="text-sm">
                        {l(
                            'That would be 36 − 5. Selling half was skipped.',
                            'זה היה 36 − 5. המכירה של המחצית נשמטה.'
                        )}
                    </li>
                )}
            </ol>
            <Button
                primary
                disabled={mode === 'direct' || step >= chain.length}
                onClick={() => setStep(step + 1)}
            >
                {l('Next step', 'הצעד הבא')}
            </Button>
        </Frame>
    );
};

export default ChainOfThought;
