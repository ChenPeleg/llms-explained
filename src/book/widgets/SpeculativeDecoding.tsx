import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, seededRandom } from '../math';
import { Button, Frame, Slider, Stat } from './kit';

const PASSES = 6;

const SpeculativeDecoding = () => {
    const { l } = useLocalized();
    const [accept, setAccept] = useState(0.8);
    const [drafted, setDrafted] = useState(4);
    const [seed, setSeed] = useState(2);

    const random = seededRandom(seed);
    const passes = Array.from({ length: PASSES }, () => {
        const draws = Array.from({ length: drafted }, () => random());
        const failed = draws.findIndex((draw) => draw >= accept);
        return failed < 0 ? drafted : failed;
    });
    const written = passes.reduce((sum, accepted) => sum + accepted + 1, 0);
    const expected = Array.from(
        { length: drafted + 1 },
        (_, i) => accept ** i
    ).reduce((a, b) => a + b, 0);
    const legend = [
        ['bg-green-500', l('draft, accepted', 'טיוטה, התקבלה')],
        ['bg-blue-600', l('from the large model', 'מהמודל הגדול')],
        [
            'bg-gray-200 dark:bg-gray-600',
            l('draft, thrown away', 'טיוטה, נזרקה'),
        ],
    ];

    return (
        <Frame
            title={l('Draft, check, correct', 'טיוטה, בדיקה, תיקון')}
            hint={l(
                'Each row is one pass of the large model.',
                'כל שורה היא מעבר אחד של המודל הגדול.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l(
                        'Chance that a draft token is accepted',
                        'הסיכוי שטוקן טיוטה יתקבל'
                    )}
                    value={accept}
                    min={0}
                    max={0.99}
                    step={0.01}
                    format={(value) => percent(value)}
                    onChange={setAccept}
                />
                <Slider
                    label={l('Tokens per draft', 'טוקנים בכל טיוטה')}
                    value={drafted}
                    min={1}
                    max={10}
                    onChange={setDrafted}
                />
            </div>
            <ol className="mb-3 space-y-1.5">
                {passes.map((accepted, i) => (
                    <li key={i} className="flex gap-1">
                        {Array.from({ length: drafted + 1 }, (_, j) => (
                            <span
                                key={j}
                                className={`h-5 w-7 rounded ${legend[j < accepted ? 0 : j === accepted ? 1 : 2][0]}`}
                            />
                        ))}
                    </li>
                ))}
            </ol>
            <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                {legend.map(([color, label]) => (
                    <li key={label} className="flex items-center gap-1">
                        <span className={`size-3 rounded-sm ${color}`} />
                        {label}
                    </li>
                ))}
            </ul>
            <Button onClick={() => setSeed(seed + 1)}>
                {l('Try again', 'ניסיון נוסף')}
            </Button>
            <div className="mt-4 grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l(
                        `Tokens written in ${PASSES} passes`,
                        `טוקנים שנכתבו ב-${PASSES} מעברים`
                    )}
                    value={String(written)}
                />
                <Stat
                    label={l(
                        'Tokens per pass, on average',
                        'טוקנים למעבר, בממוצע'
                    )}
                    value={expected.toFixed(2)}
                />
            </div>
        </Frame>
    );
};

export default SpeculativeDecoding;
