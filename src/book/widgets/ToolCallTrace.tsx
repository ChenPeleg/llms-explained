import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Frame } from './kit';

const ToolCallTrace = () => {
    const { l } = useLocalized();
    const [step, setStep] = useState(1);
    const program = l('Program', 'תוכנית');
    const model = l('Model', 'מודל');
    const messages = [
        {
            who: l('User', 'משתמש'),
            text: l(
                'We are 23 people and each one pays 17.50 euros. How much is that in dollars?',
                'אנחנו 23 אנשים וכל אחד משלם 17.50 אירו. כמה זה בדולרים?'
            ),
            color: 'border-green-500',
        },
        {
            who: model,
            code: 'calculator("23 * 17.5")',
            color: 'border-blue-500',
        },
        { who: program, code: '402.5', color: 'border-amber-500' },
        {
            who: model,
            code: 'exchange_rate("EUR", "USD")',
            color: 'border-blue-500',
        },
        { who: program, code: '1.10', color: 'border-amber-500' },
        {
            who: model,
            code: 'calculator("402.5 * 1.10")',
            color: 'border-blue-500',
        },
        { who: program, code: '442.75', color: 'border-amber-500' },
        {
            who: model,
            text: l(
                'Together that is 402.50 euros, or about 443 dollars.',
                'ביחד אלה 402.50 אירו, או בערך 443 דולר.'
            ),
            color: 'border-blue-500',
        },
    ];

    return (
        <Frame
            title={l('Two tools for one answer', 'שני כלים לתשובה אחת')}
            hint={l(
                'A prepared example with an assumed exchange rate.',
                'דוגמה מוכנה עם שער חליפין משוער.'
            )}
        >
            <ol className="mb-4 space-y-2" aria-live="polite">
                {messages
                    .slice(0, step)
                    .map(({ who, text, code, color }, i) => (
                        <li
                            key={i}
                            className={`rounded border-s-4 bg-gray-50 px-3 py-2 text-sm dark:bg-gray-900/40 ${color}`}
                        >
                            <strong className="block text-xs text-gray-600 dark:text-gray-400">
                                {who}
                            </strong>
                            {code ? <code dir="ltr">{code}</code> : text}
                        </li>
                    ))}
            </ol>
            <div className="flex gap-2">
                <Button
                    primary
                    disabled={step >= messages.length}
                    onClick={() => setStep(step + 1)}
                >
                    {l('Next', 'הבא')}
                </Button>
                <Button onClick={() => setStep(1)}>
                    {l('Start over', 'מההתחלה')}
                </Button>
            </div>
        </Frame>
    );
};

export default ToolCallTrace;
