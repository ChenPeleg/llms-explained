import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Button, Frame } from './kit';

const PAIRS = [
    [0, 1],
    [2, 3],
    [0, 2],
    [1, 3],
    [0, 3],
    [1, 2],
];
const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

const PreferenceVoting = () => {
    const { l } = useLocalized();
    const [rewards, setRewards] = useState([0, 0, 0, 0]);
    const [votes, setVotes] = useState(0);
    const answers = [
        l(
            'Sunlight contains all colours. The air scatters blue light most, so it reaches us from everywhere.',
            'באור השמש יש את כל הצבעים. האוויר מפזר בעיקר את הכחול, ולכן הוא מגיע אלינו מכל כיוון.'
        ),
        l('Because it is.', 'ככה.'),
        l(
            'What a wonderful question, you are so clever! The sky is truly fascinating and has inspired poets for ages.',
            'איזו שאלה נפלאה, איזו חוכמה! השמיים באמת מרתקים והעניקו השראה למשוררים לאורך הדורות.'
        ),
        l('Because the sea is reflected in it.', 'כי הים משתקף בהם.'),
    ];
    const pair = PAIRS[votes % PAIRS.length];
    const vote = (winner: number, loser: number) => {
        // One step of gradient descent on -log σ(r_winner - r_loser).
        const step = 1 - sigmoid(rewards[winner] - rewards[loser]);
        setRewards(
            rewards.map((reward, i) =>
                i === winner
                    ? reward + step
                    : i === loser
                      ? reward - step
                      : reward
            )
        );
        setVotes(votes + 1);
    };

    return (
        <Frame
            title={l('"Why is the sky blue?"', '"למה השמיים כחולים?"')}
            hint={l(
                'Choose the better answer several times. The rewards adjust with every vote.',
                'בחרו כמה פעמים את התשובה הטובה יותר. התגמולים מתעדכנים בכל הצבעה.'
            )}
        >
            <div className="mb-2 grid gap-3 sm:grid-cols-2">
                {pair.map((index, side) => (
                    <button
                        key={side}
                        type="button"
                        onClick={() => vote(index, pair[1 - side])}
                        className="cursor-pointer rounded-lg border border-gray-300 p-3 text-start text-sm hover:border-blue-500 hover:bg-blue-50 dark:border-gray-600 dark:hover:bg-blue-950"
                    >
                        {answers[index]}
                    </button>
                ))}
            </div>
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                {l(
                    'Prediction before your vote: the first one wins with',
                    'החיזוי לפני ההצבעה: הראשונה תנצח בהסתברות של'
                )}{' '}
                {percent(sigmoid(rewards[pair[0]] - rewards[pair[1]]))}.
            </p>
            <ol className="mb-4 space-y-2" aria-live="polite">
                {rewards
                    .map((reward, i) => ({ reward, i }))
                    .sort((a, b) => b.reward - a.reward)
                    .map(({ reward, i }) => (
                        <li
                            key={i}
                            className="flex items-baseline gap-3 text-sm"
                        >
                            <span
                                dir="ltr"
                                className="w-12 shrink-0 text-end font-mono font-semibold"
                            >
                                {reward > 0 ? '+' : ''}
                                {reward.toFixed(2)}
                            </span>
                            <span className="min-w-0 truncate">
                                {answers[i]}
                            </span>
                        </li>
                    ))}
            </ol>
            <Button
                onClick={() => {
                    setRewards([0, 0, 0, 0]);
                    setVotes(0);
                }}
            >
                {l('Start over', 'מההתחלה')}
            </Button>
        </Frame>
    );
};

export default PreferenceVoting;
