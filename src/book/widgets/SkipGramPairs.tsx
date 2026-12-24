import { useState } from 'react';
import { useLocalized } from '../localized';
import { Frame, Slider } from './kit';

const SkipGramPairs = () => {
    const { l, language } = useLocalized();
    const words = l(
        'she drank a cup of hot coffee this morning',
        'היא שתתה הבוקר כוס קפה חם ליד החלון'
    ).split(' ');
    const [centre, setCentre] = useState(3);
    const [size, setSize] = useState(2);
    const context = words
        .map((word, i) => ({ word, i }))
        .filter(({ i }) => i !== centre && Math.abs(i - centre) <= size);
    const total = words.reduce(
        (count, _, i) =>
            count + Math.min(i, size) + Math.min(words.length - 1 - i, size),
        0
    );

    return (
        <Frame
            title={l('What skip-gram learns from', 'ממה skip-gram לומד')}
            hint={l(
                'Select a centre word and change the window.',
                'בחרו מילה מרכזית ושנו את החלון.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                {words.map((word, i) => (
                    <button
                        key={`${language}-${i}`}
                        type="button"
                        aria-pressed={i === centre}
                        onClick={() => setCentre(i)}
                        className={`rounded-lg px-3 py-1.5 font-medium ${
                            i === centre
                                ? 'bg-blue-600 text-white'
                                : Math.abs(i - centre) <= size
                                  ? 'bg-green-100 dark:bg-green-900/60'
                                  : 'bg-gray-100 dark:bg-gray-700'
                        }`}
                    >
                        {word}
                    </button>
                ))}
            </div>
            <Slider
                label={l('Window: words on each side', 'חלון: מילים מכל צד')}
                value={size}
                min={1}
                max={4}
                onChange={setSize}
            />
            <p className="mt-4 mb-2 text-sm font-semibold">
                {l(
                    'Training pairs from this position',
                    'זוגות אימון מהמיקום הזה'
                )}
            </p>
            <ul className="flex flex-wrap gap-2" aria-live="polite">
                {context.map(({ word, i }) => (
                    <li
                        key={i}
                        className="rounded border border-gray-200 px-2 py-1 text-sm dark:border-gray-600"
                    >
                        <span className="font-semibold text-blue-700 dark:text-blue-300">
                            {words[centre]}
                        </span>{' '}
                        {l('→', '←')} {word}
                    </li>
                ))}
            </ul>
            <p className="mt-3 text-sm">
                {l(
                    `This short sentence alone gives ${total} pairs.`,
                    `המשפט הקצר הזה לבדו נותן ${total} זוגות.`
                )}
            </p>
        </Frame>
    );
};

export default SkipGramPairs;
