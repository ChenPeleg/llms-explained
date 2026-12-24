import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Frame } from './kit';

const PAIRS = [
    [58746, 67385],
    [30412, 25331],
    [99999, 1],
];

const CarryChain = () => {
    const { l } = useLocalized();
    const [pair, setPair] = useState(0);
    const [step, setStep] = useState(0);
    const digits = PAIRS[pair].map((n) =>
        String(n).padStart(5, '0').split('').reverse().map(Number)
    );
    const lines = digits[0].map((a, i) => {
        const b = digits[1][i];
        // Is there a carry from all the places further to the right?
        const power = 10 ** i;
        const before =
            (PAIRS[pair][0] % power) + (PAIRS[pair][1] % power) >= power
                ? 1
                : 0;
        const total = a + b + before;
        const carry = total >= 10 ? 1 : 0;
        return { a, b, before, digit: total % 10, carry, total };
    });
    const done = step >= lines.length;
    const known = lines
        .slice(0, step)
        .map(({ digit }) => digit)
        .reverse()
        .join('');
    const result = PAIRS[pair][0] + PAIRS[pair][1];

    return (
        <Frame
            title={l('Adding with scrap paper', 'חיבור עם דף טיוטה')}
            hint={l(
                'The first digit of the answer may depend on the very last ones.',
                'הספרה הראשונה של התשובה עשויה להיות תלויה דווקא באחרונות.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                {PAIRS.map(([a, b], i) => (
                    <Button
                        key={a}
                        primary={i === pair}
                        onClick={() => {
                            setPair(i);
                            setStep(0);
                        }}
                    >
                        <bdi>{`${a} + ${b}`}</bdi>
                    </Button>
                ))}
            </div>
            <ol
                dir="ltr"
                className="mb-4 min-h-36 space-y-1 font-mono text-sm"
                aria-live="polite"
            >
                {lines
                    .slice(0, step)
                    .map(({ a, b, before, total, digit, carry: next }, i) => (
                        <li key={i}>
                            {a} + {b}
                            {before ? ' + 1' : ''} = {total} → {digit}
                            {next ? `, ${l('carry', 'נשא')} 1` : ''}
                        </li>
                    ))}
                {done && (
                    <li className="font-bold text-green-700 dark:text-green-400">
                        = {result}
                    </li>
                )}
            </ol>
            <p className="mb-4 text-sm">
                {l('Known so far', 'ידוע עד עכשיו')}:{' '}
                <bdi className="font-mono font-bold">
                    {done ? result : known.padStart(6, '?')}
                </bdi>
            </p>
            <div className="flex gap-2">
                <Button
                    primary
                    disabled={done}
                    onClick={() => setStep(step + 1)}
                >
                    {l('Write the next step', 'לכתוב את הצעד הבא')}
                </Button>
                <Button onClick={() => setStep(0)}>
                    {l('Start over', 'מההתחלה')}
                </Button>
            </div>
        </Frame>
    );
};

export default CarryChain;
