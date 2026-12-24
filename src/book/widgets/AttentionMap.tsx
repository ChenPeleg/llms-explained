import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, softmax } from '../math';
import { Choice, Frame } from './kit';

/** Hand-made scores before softmax: rows look at columns. */
const EXAMPLES = [
    {
        tokens: ['The', 'cat', 'was', 'tired', 'so', 'it', 'slept'],
        scores: [
            [2, 2, 0, 0, 0, 0, 0],
            [1, 2, 0, 2, 0, 1, 1],
            [0, 2, 1, 2, 0, 0, 0],
            [0, 3, 1, 1, 0, 1, 1],
            [0, 0, 1, 2, 1, 0, 2],
            [0, 4, 0, 2, 0, 1, 1],
            [0, 3, 0, 2, 1, 2, 1],
        ],
    },
    {
        tokens: ['She', 'gave', 'him', 'the', 'red', 'book'],
        scores: [
            [2, 2, 0, 0, 0, 0],
            [3, 1, 2, 0, 0, 3],
            [1, 3, 1, 0, 0, 0],
            [0, 0, 0, 1, 1, 3],
            [0, 0, 0, 1, 1, 4],
            [0, 3, 0, 1, 3, 1],
        ],
    },
];

const AttentionMap = () => {
    const { l } = useLocalized();
    const [exampleIndex, setExampleIndex] = useState(0);
    const [mask, setMask] = useState<'off' | 'on'>('off');
    const { tokens, scores } = EXAMPLES[exampleIndex];
    const weights = scores.map((row, i) =>
        softmax(row.map((s, j) => (mask === 'on' && j > i ? -Infinity : s)))
    );

    return (
        <Frame
            title={l('Who looks at whom?', 'מי מסתכל על מי?')}
            hint={l(
                'Each row is one token spreading its attention over the columns. The scores are hand-made for illustration.',
                'כל שורה היא טוקן אחד שמחלק את הקשב שלו בין העמודות. הציונים נבנו ביד לצורך הדגמה.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-x-6 gap-y-3">
                <Choice
                    label={l('Sentence', 'משפט')}
                    value={exampleIndex}
                    onChange={setExampleIndex}
                    options={EXAMPLES.map((example, i) => ({
                        value: i,
                        label: example.tokens.slice(0, 3).join(' ') + '…',
                    }))}
                />
                <Choice
                    label={l('Causal mask', 'מיסוך סיבתי')}
                    value={mask}
                    onChange={setMask}
                    options={[
                        { value: 'off', label: l('No mask', 'בלי מיסוך') },
                        {
                            value: 'on',
                            label: l('Causal mask', 'מיסוך סיבתי'),
                        },
                    ]}
                />
            </div>
            <div className="overflow-x-auto" dir="ltr" tabIndex={0}>
                <table className="border-separate border-spacing-1 text-sm">
                    <thead>
                        <tr>
                            <td />
                            {tokens.map((token) => (
                                <th
                                    key={token}
                                    scope="col"
                                    className="px-1 font-medium"
                                >
                                    {token}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {weights.map((row, i) => (
                            <tr key={tokens[i]}>
                                <th
                                    scope="row"
                                    className="pe-2 text-right font-medium"
                                >
                                    {tokens[i]}
                                </th>
                                {row.map((weight, j) => (
                                    <td
                                        key={j}
                                        className="h-10 w-12 rounded text-center font-mono text-xs"
                                        style={{
                                            backgroundColor: `rgb(59 130 246 / ${weight})`,
                                        }}
                                    >
                                        {percent(weight)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Frame>
    );
};

export default AttentionMap;
