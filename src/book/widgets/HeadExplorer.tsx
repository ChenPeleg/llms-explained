import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, softmax } from '../math';
import { Choice, Frame } from './kit';

const TOKENS = [
    'The',
    'tired',
    'cat',
    'slept',
    'on',
    'the',
    'mat',
    'because',
    'it',
    'was',
    'warm',
];

/** For each head, the tokens (by index) that a token looks at, with scores. */
const HEADS: Record<string, Record<number, [number, number][]>> = {
    previous: Object.fromEntries(
        TOKENS.map((_, i) => [i, [[Math.max(0, i - 1), 5]]])
    ),
    subject: {
        3: [[2, 5]],
        9: [[8, 5]],
        10: [
            [8, 3],
            [6, 4],
        ],
        7: [[3, 4]],
    },
    place: {
        3: [
            [6, 5],
            [4, 2.5],
        ],
        4: [[6, 5]],
        5: [[6, 5]],
        10: [[6, 4]],
    },
    reference: {
        8: [
            [6, 5],
            [2, 3],
        ],
        6: [[8, 2]],
        2: [[8, 2]],
    },
};
type HeadName = 'previous' | 'subject' | 'place' | 'reference';

const HeadExplorer = () => {
    const { l } = useLocalized();
    const [head, setHead] = useState<HeadName>('subject');
    const [selected, setSelected] = useState(3);
    const targets = HEADS[head][selected];
    const scores = TOKENS.map(() => 0);
    // With nothing to find, a head parks its attention on the first token.
    for (const [index, score] of targets ?? [[0, 5]]) scores[index] = score;
    const weights = softmax(scores);

    return (
        <Frame
            title={l('One sentence, four heads', 'משפט אחד, ארבעה ראשים')}
            hint={l(
                'Pick a head, then a word. Darker words receive more of its attention. Hand-made example.',
                'בחרו ראש ואז מילה. מילים כהות יותר מקבלות יותר מהקשב שלה. דוגמה שנבנתה ביד.'
            )}
        >
            <Choice
                label={l('Head', 'ראש')}
                value={head}
                onChange={setHead}
                options={[
                    { value: 'subject', label: l('Who did it?', 'מי עשה?') },
                    { value: 'place', label: l('Where?', 'איפה?') },
                    {
                        value: 'reference',
                        label: l('What does “it” mean?', 'למה מתייחס "it"?'),
                    },
                    {
                        value: 'previous',
                        label: l('Previous word', 'המילה הקודמת'),
                    },
                ]}
            />
            <div className="mt-5 flex flex-wrap gap-2" dir="ltr">
                {TOKENS.map((token, i) => (
                    <button
                        key={i}
                        type="button"
                        aria-pressed={selected === i}
                        onClick={() => setSelected(i)}
                        className={`rounded-lg border-2 px-3 py-1.5 ${selected === i ? 'border-blue-600 dark:border-blue-400' : 'border-transparent'}`}
                        style={{
                            backgroundColor: `rgb(59 130 246 / ${0.08 + weights[i] * 0.6})`,
                        }}
                    >
                        {token}
                        <span className="block font-mono text-xs">
                            {percent(weights[i])}
                        </span>
                    </button>
                ))}
            </div>
            <p className="mt-3 text-sm" aria-live="polite">
                {targets
                    ? l(
                          `“${TOKENS[selected]}” looks mainly at “${TOKENS[weights.indexOf(Math.max(...weights))]}”.`,
                          `"${TOKENS[selected]}" מסתכלת בעיקר על "${TOKENS[weights.indexOf(Math.max(...weights))]}".`
                      )
                    : l(
                          'This head has nothing to find for this word, so it parks on the first token.',
                          'לראש הזה אין מה לחפש עבור המילה הזו, ולכן הוא "חונה" על הטוקן הראשון.'
                      )}
            </p>
        </Frame>
    );
};

export default HeadExplorer;
