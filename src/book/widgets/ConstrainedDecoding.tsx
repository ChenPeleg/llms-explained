import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Button, Choice, Frame } from './kit';

/** Toy candidates per step; `valid` says whether the format allows them. */
const STEPS = [
    [
        { token: 'Sure! ', p: 0.55, valid: false },
        { token: '{"name": "', p: 0.41, valid: true },
        { token: 'Dana', p: 0.04, valid: false },
    ],
    [
        { token: 'Dana', p: 0.92, valid: true },
        { token: 'she', p: 0.08, valid: true },
    ],
    [
        { token: '", "age": ', p: 0.84, valid: true },
        { token: '"}', p: 0.16, valid: false },
    ],
    [
        { token: '"thirty-one"', p: 0.52, valid: false },
        { token: '31', p: 0.45, valid: true },
        { token: 'unknown', p: 0.03, valid: false },
    ],
    [
        { token: '}', p: 0.8, valid: true },
        { token: ' years}', p: 0.2, valid: false },
    ],
];

const isValid = (text: string) => {
    try {
        const value = JSON.parse(text);
        return typeof value.name === 'string' && Number.isInteger(value.age);
    } catch {
        return false;
    }
};

const ConstrainedDecoding = () => {
    const { l } = useLocalized();
    const [mode, setMode] = useState<'free' | 'rules'>('free');
    const [step, setStep] = useState(0);
    const best = (index: number) =>
        STEPS[index]
            .filter(({ valid }) => mode === 'free' || valid)
            .reduce((a, b) => (b.p > a.p ? b : a)).token;
    // Without rules the model chats first, and only then opens the object.
    const written = STEPS.slice(0, step)
        .map((_, i) =>
            i === 0 && mode === 'free' ? 'Sure! {"name": "' : best(i)
        )
        .join('');
    const done = step === STEPS.length;
    const candidates = done ? [] : STEPS[step];
    const allowed = candidates
        .filter(({ valid }) => mode === 'free' || valid)
        .reduce((sum, { p }) => sum + p, 0);

    return (
        <Frame
            title={l('Rules for the next token', 'כללים לטוקן הבא')}
            hint={l(
                'Task: read "Dana, thirty-one years old" and return a name and a whole-number age. Toy probabilities.',
                'משימה: לקרוא "דנה, בת שלושים ואחת" ולהחזיר שם וגיל כמספר שלם. הסתברויות לדוגמה.'
            )}
        >
            <Choice
                label={l('Decoding', 'פענוח')}
                value={mode}
                onChange={(value) => {
                    setMode(value);
                    setStep(0);
                }}
                options={[
                    { value: 'free', label: l('Free', 'חופשי') },
                    { value: 'rules', label: l('With rules', 'עם כללים') },
                ]}
            />
            <pre
                dir="ltr"
                className="my-4 min-h-12 rounded-lg bg-gray-50 p-3 text-sm whitespace-pre-wrap text-gray-900 dark:bg-gray-900 dark:text-gray-100"
            >
                {written}
                {!done && <span aria-hidden="true">▍</span>}
            </pre>
            <div className="mb-4 min-h-28 space-y-2">
                {candidates.map(({ token, p, valid }) => {
                    const blocked = mode === 'rules' && !valid;
                    return (
                        <Bar
                            key={token}
                            label={`\u2066${token}\u2069${blocked ? ` (${l('forbidden', 'אסור')})` : ''}`}
                            fraction={blocked ? p : p / allowed}
                            value={blocked ? '0%' : percent(p / allowed)}
                            muted={blocked}
                        />
                    );
                })}
                {done && (
                    <p
                        className={`rounded-lg p-3 font-medium ${isValid(written) ? 'bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-200' : 'bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-200'}`}
                    >
                        {isValid(written)
                            ? l(
                                  'A program can read this: the format is exactly right.',
                                  'תוכנה יכולה לקרוא את זה: הפורמט מדויק.'
                              )
                            : l(
                                  'A program fails here: extra text, and the age is not a number.',
                                  'תוכנה תיכשל כאן: יש טקסט מיותר, והגיל אינו מספר.'
                              )}
                    </p>
                )}
            </div>
            <div className="flex gap-2">
                <Button
                    primary
                    disabled={done}
                    onClick={() => setStep(step + 1)}
                >
                    {l('Next token', 'הטוקן הבא')}
                </Button>
                <Button onClick={() => setStep(0)}>
                    {l('Start over', 'מההתחלה')}
                </Button>
            </div>
        </Frame>
    );
};

export default ConstrainedDecoding;
