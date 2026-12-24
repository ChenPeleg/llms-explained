import { useState } from 'react';
import { useLocalized } from '../localized';
import { dot, percent, softmax, sum } from '../math';
import { Button, Frame, Slider, Stat } from './kit';

const TOKENS = [
    { name: 'cat', key: [2, 0], value: [10, 0] },
    { name: 'mat', key: [0, 1], value: [0, 10] },
    { name: 'it', key: [1, 1], value: [2, 2] },
];
const START = [2, 1];

const AttentionCalculator = () => {
    const { l } = useLocalized();
    const [query, setQuery] = useState(START);
    const scores = TOKENS.map((token) => dot(query, token.key));
    const scaled = scores.map((score) => score / Math.SQRT2);
    const weights = softmax(scaled);
    const output = [0, 1].map((axis) =>
        sum(TOKENS.map((token, i) => weights[i] * token.value[axis]))
    );

    return (
        <Frame
            title={l('Attention calculator', 'מחשבון קשב')}
            hint={l(
                'Set the query of “it” and follow the numbers from left to right.',
                'קבעו את השאילתה של "it" ועקבו אחרי המספרים.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                {query.map((value, axis) => (
                    <Slider
                        key={axis}
                        label={l(
                            `Query, number ${axis + 1}`,
                            `שאילתה, מספר ${axis + 1}`
                        )}
                        value={value}
                        min={-3}
                        max={4}
                        step={0.5}
                        onChange={(next) =>
                            setQuery(
                                query.map((q, i) => (i === axis ? next : q))
                            )
                        }
                    />
                ))}
            </div>
            <div className="overflow-x-auto" dir="ltr">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-left">
                            {[
                                '',
                                'key',
                                'q · k',
                                '÷ √2',
                                'softmax',
                                'value',
                            ].map((label) => (
                                <th
                                    key={label}
                                    className="px-2 py-1 font-medium"
                                >
                                    {label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="font-mono">
                        {TOKENS.map((token, i) => (
                            <tr
                                key={token.name}
                                style={{
                                    backgroundColor: `rgb(59 130 246 / ${weights[i] * 0.5})`,
                                }}
                            >
                                <th className="px-2 py-1.5 text-left">
                                    {token.name}
                                </th>
                                <td className="px-2">
                                    ({token.key.join(', ')})
                                </td>
                                <td className="px-2">{scores[i].toFixed(1)}</td>
                                <td className="px-2">{scaled[i].toFixed(2)}</td>
                                <td className="px-2 font-bold">
                                    {percent(weights[i])}
                                </td>
                                <td className="px-2">
                                    ({token.value.join(', ')})
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <Stat
                    label={l('New vector for “it”', 'הווקטור החדש של "it"')}
                    value={`(${output.map((x) => x.toFixed(1)).join(', ')})`}
                />
                <Button onClick={() => setQuery(START)}>
                    {l('Reset', 'איפוס')}
                </Button>
            </div>
        </Frame>
    );
};

export default AttentionCalculator;
