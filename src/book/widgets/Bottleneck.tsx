import { useMemo, useState } from 'react';
import { useLocalized } from '../localized';
import { dot, seededRandom } from '../math';
import { Frame, Slider, Stat } from './kit';

/** A random vector of ±1 that stands for one word in one position. */
const codeFor = (word: number, position: number, size: number) => {
    const random = seededRandom(word * 1009 + position * 9176 + 7);
    return Array.from({ length: size }, () => (random() < 0.5 ? -1 : 1));
};

/**
 * Adds one random vector per word into a single vector, then asks for each
 * position which word fits best. A simple stand-in for a trained encoder.
 */
const recall = (length: number, size: number, vocabulary: number) => {
    const memory = Array<number>(size).fill(0);
    for (let position = 0; position < length; position++) {
        codeFor(position, position, size).forEach((value, i) => {
            memory[i] += value;
        });
    }
    return Array.from({ length }, (_, position) => {
        let best = 0;
        let bestScore = -Infinity;
        for (let word = 0; word < vocabulary; word++) {
            const score = dot(memory, codeFor(word, position, size));
            if (score > bestScore) [best, bestScore] = [word, score];
        }
        return best;
    });
};

const Bottleneck = () => {
    const { l } = useLocalized();
    const words = l(
        'after the long meeting in Vienna the tired minister told three reporters that the new bridge over the river would open in June although nobody had paid for the last part yet',
        'אחרי הישיבה הארוכה בווינה סיפר השר העייף לשלושה עיתונאים שהגשר החדש מעל הנהר הגדול ייפתח כבר בחודש יוני אף שאיש עדיין לא שילם עבור החלק האחרון של העבודה עד עכשיו לפחות'
    ).split(' ');
    const [length, setLength] = useState(6);
    const [size, setSize] = useState(128);
    const answers = useMemo(
        () => recall(length, size, words.length),
        [length, size, words.length]
    );
    const correct = answers.filter((word, i) => words[word] === words[i]);

    return (
        <Frame
            title={l(
                'Squeeze a sentence into one vector',
                'דחסו משפט לתוך וקטור אחד'
            )}
            hint={l(
                'All words are added into a single vector and then read back. A simple stand-in for a real encoder, with the same problem.',
                'כל המילים מסוכמות לתוך וקטור יחיד ואז נקראות ממנו בחזרה. תחליף פשוט למקודד אמיתי, עם אותה בעיה.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Words in the sentence', 'מילים במשפט')}
                    value={length}
                    min={2}
                    max={words.length}
                    onChange={setLength}
                />
                <Slider
                    label={l('Numbers in the vector', 'מספרים בווקטור')}
                    value={size}
                    min={16}
                    max={256}
                    step={16}
                    onChange={setSize}
                />
            </div>
            <p className="mb-1 text-sm font-semibold">
                {l('What went in', 'מה נכנס')}
            </p>
            <p className="mb-3">{words.slice(0, length).join(' ')}</p>
            <p className="mb-1 text-sm font-semibold">
                {l('What can be read back', 'מה אפשר לקרוא בחזרה')}
            </p>
            <p className="mb-4 flex flex-wrap gap-1">
                {answers.map((word, i) => (
                    <span
                        key={i}
                        className={`rounded px-1 ${
                            words[word] === words[i]
                                ? ''
                                : 'bg-red-100 line-through dark:bg-red-900/60'
                        }`}
                    >
                        {words[word]}
                    </span>
                ))}
            </p>
            <div aria-live="polite">
                <Stat
                    label={l('Words recovered', 'מילים ששוחזרו')}
                    value={`${correct.length} / ${length}`}
                />
            </div>
        </Frame>
    );
};

export default Bottleneck;
