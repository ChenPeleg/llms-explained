import { useState } from 'react';
import { afterDuel, winProbability } from '../elo';
import { useLocalized } from '../localized';
import { percent, seededRandom } from '../math';
import { Bar, Button, Frame } from './kit';

/** The hidden strength that the duels should bring to light. */
const STRENGTH = [1250, 1120, 1000, 880, 750];
const START = STRENGTH.map(() => 1000);

const EloArena = () => {
    const { l } = useLocalized();
    const [ratings, setRatings] = useState(START);
    const [duels, setDuels] = useState(0);
    const [last, setLast] = useState<[number, number]>();
    const name = (i: number) => `${l('Model', 'מודל')} ${'ABCDE'[i]}`;

    const play = (count: number) => {
        const next = [...ratings];
        let pair: [number, number] = [0, 1];
        const random = seededRandom(duels + 11);
        for (let n = 0; n < count; n++) {
            const x = Math.floor(random() * 5);
            const y = (x + 1 + Math.floor(random() * 4)) % 5;
            pair =
                random() < winProbability(STRENGTH[x], STRENGTH[y])
                    ? [x, y]
                    : [y, x];
            [next[pair[0]], next[pair[1]]] = afterDuel(
                next[pair[0]],
                next[pair[1]]
            );
        }
        setRatings(next);
        setDuels(duels + count);
        setLast(pair);
    };

    return (
        <Frame
            title={l('Five unknown models', 'חמישה מודלים לא ידועים')}
            hint={l(
                'Everyone starts with 1,000 points. The hidden order is A, B, C, D, E.',
                'כולם מתחילים עם 1,000 נקודות. הסדר הנסתר הוא A, B, C, D, E.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                <Button primary onClick={() => play(1)}>
                    {l('One duel', 'דו-קרב אחד')}
                </Button>
                <Button onClick={() => play(20)}>
                    {l('20 duels', '20 דו-קרבות')}
                </Button>
                <Button onClick={() => play(500)}>
                    {l('500 duels', '500 דו-קרבות')}
                </Button>
                <Button
                    onClick={() => {
                        setRatings(START);
                        setDuels(0);
                        setLast(undefined);
                    }}
                >
                    {l('Start over', 'מההתחלה')}
                </Button>
            </div>
            <div className="mb-3 space-y-2">
                {ratings
                    .map((rating, i) => ({ rating, i }))
                    .sort((a, b) => b.rating - a.rating)
                    .map(({ rating, i }) => (
                        <Bar
                            key={i}
                            label={name(i)}
                            fraction={Math.max(0, (rating - 600) / 800)}
                            value={rating.toFixed(0)}
                        />
                    ))}
            </div>
            <p className="text-sm" aria-live="polite">
                {l('Duels', 'דו-קרבות')}: {duels}
                {last &&
                    ` · ${l('Last winner', 'המנצח האחרון')}: ${name(last[0])} (${l('against', 'נגד')} ${name(last[1])})`}
            </p>
            <p className="mt-1 text-sm">
                {l('Expected: A beats E in', 'צפוי: A מנצח את E ב')}
                {l(' ', '-')}
                <strong>
                    {percent(winProbability(ratings[0], ratings[4]))}
                </strong>
            </p>
        </Frame>
    );
};

export default EloArena;
