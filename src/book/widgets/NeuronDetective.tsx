import { useState } from 'react';
import { useLocalized } from '../localized';
import { praiseScore } from '../interpretability';
import { Frame } from './kit';

const SENTENCES = [
    { text: 'The film is good.', kind: 1, harsh: 0, not: 0 },
    { text: 'The film is bad.', kind: 0, harsh: 1, not: 0 },
    { text: 'The film is not good.', kind: 1, harsh: 0, not: 1 },
    { text: 'The film is not bad.', kind: 0, harsh: 1, not: 1 },
];
const ALL_ON = [false, false, false, false];

const NeuronDetective = () => {
    const { l } = useLocalized();
    const [off, setOff] = useState(ALL_ON);
    const [open, setOpen] = useState(false);
    const verdict = (score: number) =>
        score > 0
            ? `👍 ${l('praise', 'מחמאה')}`
            : score < 0
              ? `👎 ${l('criticism', 'ביקורת')}`
              : `🤷 ${l('undecided', 'לא ברור')}`;
    const jobs = [
        l('fires for "good"', 'נדלק על "good"'),
        l('fires for "bad"', 'נדלק על "bad"'),
        l('fires for "not" with "good"', 'נדלק על "not" יחד עם "good"'),
        l('fires for "not" with "bad"', 'נדלק על "not" יחד עם "bad"'),
    ];

    return (
        <Frame
            title={l('Neuron detective', 'בלש הנוירונים')}
            hint={l(
                'Switch neurons off, watch which answers change, and guess what each one does.',
                'כבו נוירונים, ראו אילו תשובות משתנות, ונחשו מה כל אחד עושה.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                {ALL_ON.map((_, i) => (
                    <button
                        key={i}
                        type="button"
                        aria-pressed={!off[i]}
                        onClick={() =>
                            setOff(off.map((o, j) => (j === i ? !o : o)))
                        }
                        className={`rounded-lg px-3 py-2 text-sm font-medium ${
                            off[i]
                                ? 'bg-gray-100 text-gray-600 line-through dark:bg-gray-700 dark:text-gray-300'
                                : 'bg-amber-200 text-amber-950 dark:bg-amber-700 dark:text-amber-50'
                        }`}
                    >
                        {l('Neuron', 'נוירון')} {i + 1}
                    </button>
                ))}
            </div>
            <ul className="space-y-2" aria-live="polite">
                {SENTENCES.map((sentence) => {
                    const now = praiseScore(sentence, off);
                    const changed =
                        Math.sign(now) !==
                        Math.sign(praiseScore(sentence, ALL_ON));
                    return (
                        <li
                            key={sentence.text}
                            className={`flex flex-wrap justify-between gap-2 rounded p-2 text-sm ${changed ? 'bg-pink-100 dark:bg-pink-950' : 'bg-gray-50 dark:bg-gray-900/40'}`}
                        >
                            <bdi>{sentence.text}</bdi>
                            <span>{verdict(now)}</span>
                        </li>
                    );
                })}
            </ul>
            <button
                type="button"
                className="mt-4 text-sm underline"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                {l('Show the solution', 'להראות את הפתרון')}
            </button>
            {open && (
                <ol className="mt-2 list-decimal space-y-1 ps-5 text-sm">
                    {jobs.map((job) => (
                        <li key={job}>{job}</li>
                    ))}
                </ol>
            )}
        </Frame>
    );
};

export default NeuronDetective;
