import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame, Slider, Stat } from './kit';

const number = (value: number) => value.toLocaleString('en');

const TokenBudget = () => {
    const { l } = useLocalized();
    const [window, setWindow] = useState(128000);
    const [system, setSystem] = useState(1500);
    const [documents, setDocuments] = useState(20000);
    const [turns, setTurns] = useState(20);
    const [question, setQuestion] = useState(150);
    const [answer, setAnswer] = useState(500);

    const fixed = system + documents;
    const history = (turns - 1) * (question + answer);
    const used = fixed + history + question + answer;
    // Turn t sends the fixed part, t questions and the t-1 earlier answers.
    const totalInput =
        turns * fixed +
        (question * turns * (turns + 1)) / 2 +
        (answer * turns * (turns - 1)) / 2;
    const over = used > window;

    const parts = [
        [l('Instructions', 'הוראות'), system, 'bg-purple-500'],
        [l('Documents', 'מסמכים'), documents, 'bg-blue-500'],
        [l('Earlier turns', 'תורות קודמים'), history, 'bg-amber-500'],
        [
            l('Last question and answer', 'שאלה ותשובה אחרונות'),
            question + answer,
            'bg-green-500',
        ],
    ] as const;

    return (
        <Frame
            title={l('Plan a token budget', 'תכננו תקציב טוקנים')}
            hint={l(
                'What the window holds at the last turn of a conversation.',
                'מה נמצא בחלון בתור האחרון של שיחה.'
            )}
        >
            <Choice
                label={l('Context window', 'חלון הקשר')}
                value={String(window)}
                onChange={(value) => setWindow(Number(value))}
                options={[8000, 32000, 128000, 1000000].map((size) => ({
                    value: String(size),
                    label: number(size),
                }))}
            />
            <div className="my-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Instructions', 'הוראות')}
                    value={system}
                    min={0}
                    max={10000}
                    step={100}
                    format={number}
                    onChange={setSystem}
                />
                <Slider
                    label={l('Documents', 'מסמכים')}
                    value={documents}
                    min={0}
                    max={100000}
                    step={1000}
                    format={number}
                    onChange={setDocuments}
                />
                <Slider
                    label={l('Turns', 'תורות')}
                    value={turns}
                    min={1}
                    max={100}
                    onChange={setTurns}
                />
                <Slider
                    label={l('Tokens per question', 'טוקנים לשאלה')}
                    value={question}
                    min={10}
                    max={2000}
                    step={10}
                    format={number}
                    onChange={setQuestion}
                />
                <Slider
                    label={l('Tokens per answer', 'טוקנים לתשובה')}
                    value={answer}
                    min={50}
                    max={4000}
                    step={50}
                    format={number}
                    onChange={setAnswer}
                />
            </div>
            <div className="flex h-6 overflow-hidden rounded bg-gray-200 dark:bg-gray-700">
                {parts.map(([label, tokens, color]) => (
                    <div
                        key={label}
                        className={color}
                        style={{
                            width: `${(tokens / Math.max(used, window)) * 100}%`,
                        }}
                    />
                ))}
            </div>
            <ul className="my-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                {parts.map(([label, tokens, color]) => (
                    <li key={label} className="flex items-center gap-1">
                        <span className={`size-3 rounded-sm ${color}`} />
                        {label}: {number(tokens)}
                    </li>
                ))}
            </ul>
            <p
                aria-live="polite"
                className={`mb-3 text-sm font-medium ${over ? 'text-red-700 dark:text-red-400' : ''}`}
            >
                {over
                    ? l(
                          `Too long by ${number(used - window)} tokens. Something must be shortened or dropped.`,
                          `חריגה של ${number(used - window)} טוקנים. צריך לקצר או להשמיט משהו.`
                      )
                    : l(
                          `${number(window - used)} tokens are still free.`,
                          `נותרו ${number(window - used)} טוקנים פנויים.`
                      )}
            </p>
            <div className="grid grid-cols-2 gap-2">
                <Stat
                    label={l('In the window now', 'בחלון כעת')}
                    value={number(used)}
                />
                <Stat
                    label={l(
                        'Input sent over all turns',
                        'קלט שנשלח בכל התורות'
                    )}
                    value={number(totalInput)}
                />
            </div>
        </Frame>
    );
};

export default TokenBudget;
