import { useState } from 'react';
import { useLocalized } from '../localized';
import { Bar, Choice, Frame } from './kit';

const PromptSensitivity = () => {
    const { l } = useLocalized();
    const [examples, setExamples] = useState<'0' | '2'>('0');
    const [thinking, setThinking] = useState<'no' | 'yes'>('no');
    // Invented, but of a realistic order of magnitude for a small model.
    const score =
        42 + (examples === '2' ? 7 : 0) + (thinking === 'yes' ? 16 : 0);
    const shots = l(
        'Question: Dan has 2 apples and buys 3. How many?\nAnswer: 5\n\nQuestion: A box holds 4 pens. How many are in 6 boxes?\nAnswer: 24\n\n',
        'שאלה: לדן יש 2 תפוחים והוא קונה 3. כמה יש לו?\nתשובה: 5\n\nשאלה: בקופסה יש 4 עטים. כמה יש ב-6 קופסאות?\nתשובה: 24\n\n'
    );
    const question = l(
        'Question: A train has 8 cars with 40 seats each. 35 seats are empty. How many people are sitting?\n',
        'שאלה: ברכבת 8 קרונות עם 40 מושבים בכל אחד. 35 מושבים ריקים. כמה אנשים יושבים?\n'
    );

    return (
        <Frame
            title={l('Same model, same question', 'אותו מודל, אותה שאלה')}
            hint={l(
                'The scores are invented and only show a typical direction.',
                'הציונים מומצאים ומראים רק כיוון אופייני.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-4">
                <Choice
                    label={l('Examples', 'דוגמאות')}
                    value={examples}
                    onChange={setExamples}
                    options={[
                        { value: '0', label: l('No examples', 'בלי דוגמאות') },
                        { value: '2', label: l('Two examples', 'שתי דוגמאות') },
                    ]}
                />
                <Choice
                    label={l('Thinking', 'חשיבה')}
                    value={thinking}
                    onChange={setThinking}
                    options={[
                        {
                            value: 'no',
                            label: l('Answer at once', 'לענות מיד'),
                        },
                        { value: 'yes', label: l('Think first', 'קודם לחשוב') },
                    ]}
                />
            </div>
            <p className="mb-4 rounded-lg bg-gray-50 p-3 text-sm whitespace-pre-line dark:bg-gray-900/40">
                {examples === '2' && shots}
                {question}
                {thinking === 'yes'
                    ? l(
                          'Think step by step, then answer.',
                          'חשבו צעד אחר צעד, ואז ענו.'
                      )
                    : l('Answer:', 'תשובה:')}
            </p>
            <div aria-live="polite">
                <Bar
                    label={l('Benchmark score', 'ציון במבחן')}
                    fraction={score / 100}
                    value={`${score}%`}
                />
            </div>
        </Frame>
    );
};

export default PromptSensitivity;
