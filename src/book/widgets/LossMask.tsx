import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame, Stat } from './kit';

const LossMask = () => {
    const { l } = useLocalized();
    const [mask, setMask] = useState<'answer' | 'all'>('answer');
    const user: [string, number][] = l(
        'How many legs does a spider have ?',
        'כמה רגליים יש לעכביש ?'
    )
        .split(' ')
        .map((word, i) => [word, [6.1, 3.2, 4.8, 1.9, 0.7, 5.5, 0.4, 0.3][i]]);
    const answer: [string, number][] = [
        ...l('A spider has eight legs .', 'לעכביש יש שמונה רגליים .').split(
            ' '
        ),
        l('[end]', '[סיום]'),
    ].map((word, i) => [word, [1.2, 0.3, 0.2, 0.9, 0.1, 0.4, 0.8][i]]);
    const rows = [
        { name: l('User', 'משתמש'), tokens: user, counted: mask === 'all' },
        { name: l('Assistant', 'עוזר'), tokens: answer, counted: true },
    ];
    const losses = rows
        .filter(({ counted }) => counted)
        .flatMap(({ tokens }) => tokens.map(([, loss]) => loss));

    return (
        <Frame
            title={l(
                'What does the model get graded on?',
                'על מה המודל מקבל ציון?'
            )}
            hint={l(
                'Below each token is its loss (toy numbers). Coloured tokens count.',
                'מתחת לכל טוקן מופיע ההפסד שלו (מספרים לדוגמה). הטוקנים הצבועים נספרים.'
            )}
        >
            <Choice
                label={l('Count', 'מה נספר')}
                value={mask}
                onChange={setMask}
                options={[
                    {
                        value: 'answer',
                        label: l('Only the answer', 'רק התשובה'),
                    },
                    { value: 'all', label: l('Everything', 'הכול') },
                ]}
            />
            <div className="my-4 space-y-3">
                {rows.map(({ name, tokens, counted }) => (
                    <div key={name}>
                        <p className="mb-1 text-sm font-semibold">{name}</p>
                        <div className="flex flex-wrap gap-1">
                            {tokens.map(([token, loss], i) => (
                                <span
                                    key={i}
                                    className={`rounded px-2 py-1 text-center text-sm ${counted ? 'bg-blue-100 dark:bg-blue-900/60' : 'bg-gray-100 text-gray-600 dark:bg-gray-700/60 dark:text-gray-300'}`}
                                >
                                    <bdi>{token}</bdi>
                                    <span className="block font-mono text-xs">
                                        {counted ? loss.toFixed(1) : '–'}
                                    </span>
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Tokens that count', 'טוקנים שנספרים')}
                    value={String(losses.length)}
                />
                <Stat
                    label={l('Average loss', 'הפסד ממוצע')}
                    value={(
                        losses.reduce((a, b) => a + b, 0) / losses.length
                    ).toFixed(2)}
                />
            </div>
        </Frame>
    );
};

export default LossMask;
