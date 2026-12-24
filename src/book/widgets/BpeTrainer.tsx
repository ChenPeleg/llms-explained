import { useMemo, useState } from 'react';
import { countPairs, mergePair, toWords, type Pair, type Word } from '../bpe';
import { useLocalized } from '../localized';
import { Bar, Button, Choice, Frame } from './kit';

const TEXTS = {
    paper: 'low low low low low lower lower newest newest newest newest newest newest widest widest widest',
    hebrew: 'ספר ספר ספר ספרים ספרים הספר הספר הספרים ספרייה ספרן מספר מספרים סיפור כותב כותבים',
};
type TextName = keyof typeof TEXTS;

const BpeTrainer = () => {
    const { l } = useLocalized();
    const [name, setName] = useState<TextName>('paper');
    const [steps, setSteps] = useState(0);

    const { words, merges, pairs } = useMemo(() => {
        let state: Word[] = toWords(TEXTS[name]);
        const done: Pair[] = [];
        for (let i = 0; i < steps; i++) {
            const [best] = countPairs(state);
            if (!best) break;
            state = mergePair(state, best);
            done.push(best);
        }
        return { words: state, merges: done, pairs: countPairs(state) };
    }, [name, steps]);

    // A pair seen once is no pattern, so training stops there.
    const finished = !pairs.length || pairs[0].count < 2;
    const top = pairs.slice(0, 5);

    return (
        <Frame
            title={l('Train your own BPE', 'אמנו BPE משלכם')}
            hint={l(
                'Every press performs one merge: the most frequent pair becomes a new token.',
                'כל לחיצה מבצעת מיזוג אחד: הזוג השכיח ביותר הופך לטוקן חדש.'
            )}
        >
            <Choice
                label={l('Training text', 'טקסט אימון')}
                value={name}
                onChange={(value) => {
                    setName(value);
                    setSteps(0);
                }}
                options={[
                    { value: 'paper', label: l('English', 'אנגלית') },
                    { value: 'hebrew', label: l('Hebrew', 'עברית') },
                ]}
            />
            <div className="my-4 flex flex-wrap gap-2">
                <Button
                    primary
                    disabled={finished}
                    onClick={() => setSteps(steps + 1)}
                >
                    {l('Merge the top pair', 'מיזוג הזוג המוביל')}
                </Button>
                <Button
                    disabled={steps === 0}
                    onClick={() => setSteps(steps - 1)}
                >
                    {l('Undo', 'ביטול')}
                </Button>
                <Button disabled={steps === 0} onClick={() => setSteps(0)}>
                    {l('Start over', 'מההתחלה')}
                </Button>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <p className="mb-2 text-sm font-semibold">
                        {l(
                            'Words, as they are split now',
                            'המילים, כפי שהן מפוצלות כעת'
                        )}
                    </p>
                    <ul className="space-y-1.5">
                        {words.map(({ pieces, count }) => (
                            <li
                                key={pieces.join('')}
                                className="flex items-center gap-2"
                            >
                                <span
                                    dir="ltr"
                                    className="w-8 text-xs text-gray-600 dark:text-gray-400"
                                >
                                    × {count}
                                </span>
                                <span
                                    dir={name === 'hebrew' ? 'rtl' : 'ltr'}
                                    className="flex flex-wrap gap-1"
                                >
                                    {pieces.map((piece, i) => (
                                        <span
                                            key={i}
                                            className={`rounded px-1.5 font-mono ${
                                                piece.length > 1
                                                    ? 'bg-blue-100 dark:bg-blue-900/60'
                                                    : 'bg-gray-100 dark:bg-gray-700'
                                            }`}
                                        >
                                            {piece}
                                        </span>
                                    ))}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <p className="mb-2 text-sm font-semibold">
                        {finished
                            ? l(
                                  'No pair appears more than once. Done.',
                                  'אין זוג שמופיע יותר מפעם אחת. סיימנו.'
                              )
                            : l('Most frequent pairs', 'הזוגות השכיחים ביותר')}
                    </p>
                    {!finished && (
                        <div className="space-y-1.5">
                            {top.map((pair, i) => (
                                <Bar
                                    key={`${pair.left} ${pair.right}`}
                                    label={`${pair.left} + ${pair.right}`}
                                    fraction={pair.count / top[0].count}
                                    value={String(pair.count)}
                                    muted={i > 0}
                                />
                            ))}
                        </div>
                    )}
                    <p className="mt-4 mb-1 text-sm font-semibold">
                        {l('Tokens learned', 'טוקנים שנלמדו')}: {merges.length}
                    </p>
                    <p className="flex flex-wrap gap-1">
                        {merges.map(({ left, right }, i) => (
                            <bdi
                                key={i}
                                className="rounded bg-green-100 px-1.5 font-mono text-sm dark:bg-green-900/60"
                            >
                                {left + right}
                            </bdi>
                        ))}
                    </p>
                </div>
            </div>
        </Frame>
    );
};

export default BpeTrainer;
