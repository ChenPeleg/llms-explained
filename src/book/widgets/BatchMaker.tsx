import { useState } from 'react';
import { useLocalized } from '../localized';
import { STORY } from '../stories';
import { Button, Frame, Slider } from './kit';

const show = (character: string) => (character === ' ' ? '␣' : character);

const BatchMaker = () => {
    const { l, pick } = useLocalized();
    const text = pick(STORY);
    const [start, setStart] = useState(4);
    const [size, setSize] = useState(8);
    const [showNumbers, setShowNumbers] = useState(false);
    const characters = [...new Set(text)].sort();
    const cell = (character: string) =>
        showNumbers ? String(characters.indexOf(character)) : show(character);
    const window = text.slice(start, start + size + 1);
    const rows = [
        { name: 'x', letters: window.slice(0, -1) },
        { name: 'y', letters: window.slice(1) },
    ];

    return (
        <Frame
            title={l('Cut out a training example', 'לגזור דוגמת אימון')}
            hint={l(
                'The answers y are the same text as x, one character further on.',
                'התשובות y הן אותו טקסט כמו x, תו אחד קדימה.'
            )}
        >
            <p className="mb-4 rounded-lg bg-gray-50 p-3 font-mono text-sm leading-7 dark:bg-gray-900/40">
                {text.slice(0, start)}
                <mark className="rounded bg-blue-200 text-gray-900">
                    {window}
                </mark>
                {text.slice(start + size + 1, 110)}…
            </p>
            <div className="mb-4 overflow-x-auto">
                <table className="font-mono text-sm">
                    <tbody>
                        {rows.map(({ name, letters }) => (
                            <tr key={name}>
                                <th className="pe-3 font-semibold">{name}</th>
                                {[...letters].map((character, i) => (
                                    <td key={i} className="p-0.5">
                                        <span className="block min-w-7 rounded bg-gray-100 px-1 py-1 text-center dark:bg-gray-700">
                                            {cell(character)}
                                        </span>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Start', 'התחלה')}
                    min={0}
                    max={60}
                    value={start}
                    onChange={setStart}
                />
                <Slider
                    label={l('Context length', 'אורך ההקשר')}
                    min={2}
                    max={16}
                    value={size}
                    onChange={setSize}
                />
            </div>
            <Button onClick={() => setShowNumbers(!showNumbers)}>
                {showNumbers
                    ? l('Show characters', 'להציג תווים')
                    : l('Show numbers', 'להציג מספרים')}
            </Button>
            <p className="mt-4 text-sm" aria-live="polite">
                {l(
                    `This piece holds ${size} small exercises at once. The last one: after`,
                    `הקטע הזה מכיל ${size} תרגילים קטנים בבת אחת. האחרון: אחרי`
                )}{' '}
                <bdi className="font-mono font-semibold">
                    “{window.slice(0, -1)}”
                </bdi>{' '}
                {l('comes', 'בא')}{' '}
                <bdi className="font-mono font-semibold">
                    “{show(window.slice(-1))}”
                </bdi>
                .
            </p>
        </Frame>
    );
};

export default BatchMaker;
