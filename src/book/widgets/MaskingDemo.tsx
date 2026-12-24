import { useState } from 'react';
import { useLocalized } from '../localized';
import { seededRandom } from '../math';
import { Button, Frame } from './kit';

type Treatment = 'masked' | 'random' | 'kept';

const MaskingDemo = () => {
    const { l } = useLocalized();
    const [seed, setSeed] = useState(3);
    const [revealed, setRevealed] = useState(false);
    const words = l(
        'the small boat left the harbour before sunrise and nobody in the village knew where the captain was going or when he would come back with the fish he had promised',
        'הסירה הקטנה עזבה את הנמל לפני הזריחה ואיש בכפר לא ידע לאן הקברניט נוסע או מתי הוא יחזור עם הדגים שהבטיח להביא לכל המשפחות לפני החג'
    ).split(' ');
    const random = seededRandom(seed);
    const items = words.map((word) => {
        const [pick, kind, replacement] = [random(), random(), random()];
        const treatment: Treatment | undefined =
            pick >= 0.15
                ? undefined
                : kind < 0.8
                  ? 'masked'
                  : kind < 0.9
                    ? 'random'
                    : 'kept';
        return {
            word,
            treatment,
            shown:
                treatment === 'masked'
                    ? '[MASK]'
                    : treatment === 'random'
                      ? words[Math.floor(replacement * words.length)]
                      : word,
        };
    });
    const count = items.filter(({ treatment }) => treatment).length;
    const styles: Record<Treatment, string> = {
        masked: 'bg-blue-100 dark:bg-blue-900/60',
        random: 'bg-amber-100 dark:bg-amber-900/60',
        kept: 'bg-green-100 dark:bg-green-900/60',
    };

    return (
        <Frame
            title={l('Hide 15% of the words', 'להסתיר 15% מהמילים')}
            hint={l(
                `Coloured words are the targets. In this round there are ${count} of ${words.length}.`,
                `המילים הצבעוניות הן המטרות. בסיבוב הזה יש ${count} מתוך ${words.length}.`
            )}
        >
            <p className="mb-4 flex flex-wrap gap-x-1.5 gap-y-2 leading-relaxed">
                {items.map(({ word, shown, treatment }, i) => (
                    <span
                        key={i}
                        className={
                            treatment
                                ? `rounded px-1.5 font-medium ${styles[treatment]}`
                                : undefined
                        }
                    >
                        <bdi>{treatment && revealed ? word : shown}</bdi>
                    </span>
                ))}
            </p>
            <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                {(
                    [
                        ['masked', l('replaced by [MASK]', 'הוחלפה ב-[MASK]')],
                        [
                            'random',
                            l(
                                'replaced by a random word',
                                'הוחלפה במילה אקראית'
                            ),
                        ],
                        [
                            'kept',
                            l('kept, but still a target', 'נשארה, ועדיין מטרה'),
                        ],
                    ] as const
                ).map(([treatment, label]) => (
                    <li key={treatment} className="flex items-center gap-1">
                        <span
                            className={`size-3 rounded-sm ${styles[treatment]}`}
                        />
                        {label}
                    </li>
                ))}
            </ul>
            <div className="flex gap-2">
                <Button
                    primary
                    onClick={() => {
                        setSeed(seed + 1);
                        setRevealed(false);
                    }}
                >
                    {l('Draw again', 'הגרלה חדשה')}
                </Button>
                <Button onClick={() => setRevealed(!revealed)}>
                    {revealed
                        ? l('Hide the answers', 'הסתרת התשובות')
                        : l('Show the answers', 'הצגת התשובות')}
                </Button>
            </div>
        </Frame>
    );
};

export default MaskingDemo;
