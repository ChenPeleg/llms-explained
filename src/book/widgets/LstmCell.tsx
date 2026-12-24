import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Frame, Slider, Stat } from './kit';

const decimals = (value: number) => value.toFixed(2);

const LstmCell = () => {
    const { l } = useLocalized();
    const [cell, setCell] = useState(0.8);
    const [forget, setForget] = useState(0.9);
    const [input, setInput] = useState(0.2);
    const [candidate, setCandidate] = useState(-0.5);
    const [output, setOutput] = useState(0.7);
    const next = forget * cell + input * candidate;
    const hidden = output * Math.tanh(next);
    const settings = [
        {
            name: l('Remember', 'לזכור'),
            values: [1, 0, 0.5],
        },
        {
            name: l('Replace', 'להחליף'),
            values: [0, 1, 0.5],
        },
        {
            name: l('Keep silent', 'לשתוק'),
            values: [1, 0, 0],
        },
    ];

    return (
        <Frame
            title={l('Be the three guards', 'היו שלושת השומרים')}
            hint={l(
                'Set the gates, then move on to the next word and see what stays in the notebook.',
                'קבעו את השערים, המשיכו למילה הבאה וראו מה נשאר במחברת.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                {settings.map(({ name, values: [f, i, o] }) => (
                    <Button
                        key={name}
                        onClick={() => {
                            setForget(f);
                            setInput(i);
                            setOutput(o);
                        }}
                    >
                        {name}
                    </Button>
                ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Forget gate f', 'שער השכחה f')}
                    value={forget}
                    min={0}
                    max={1}
                    step={0.05}
                    format={decimals}
                    onChange={setForget}
                />
                <Slider
                    label={l('Input gate i', 'שער הקלט i')}
                    value={input}
                    min={0}
                    max={1}
                    step={0.05}
                    format={decimals}
                    onChange={setInput}
                />
                <Slider
                    label={l('Output gate o', 'שער הפלט o')}
                    value={output}
                    min={0}
                    max={1}
                    step={0.05}
                    format={decimals}
                    onChange={setOutput}
                />
                <Slider
                    label={l('New information', 'מידע חדש')}
                    value={candidate}
                    min={-1}
                    max={1}
                    step={0.1}
                    format={decimals}
                    onChange={setCandidate}
                />
            </div>
            <p
                dir="ltr"
                className="my-4 rounded-lg bg-gray-50 p-3 text-center font-mono text-sm dark:bg-gray-900/40"
            >
                c = {decimals(forget)} · {decimals(cell)} + {decimals(input)} ·{' '}
                {decimals(candidate)} = {decimals(next)}
            </p>
            <div className="mb-4 grid grid-cols-3 gap-2" aria-live="polite">
                <Stat
                    label={l('Memory now', 'הזיכרון כעת')}
                    value={decimals(cell)}
                />
                <Stat
                    label={l('Memory after', 'הזיכרון אחרי')}
                    value={decimals(next)}
                />
                <Stat
                    label={l('Shown outside h', 'מוצג החוצה h')}
                    value={decimals(hidden)}
                />
            </div>
            <div className="flex gap-2">
                <Button primary onClick={() => setCell(next)}>
                    {l('Next word', 'למילה הבאה')}
                </Button>
                <Button onClick={() => setCell(0.8)}>
                    {l('Reset memory', 'איפוס הזיכרון')}
                </Button>
            </div>
        </Frame>
    );
};

export default LstmCell;
