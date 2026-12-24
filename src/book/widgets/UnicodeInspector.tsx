import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Frame, Stat } from './kit';

const MAX_CHARACTERS = 24;
const encoder = new TextEncoder();

const hex = (value: number, digits: number) =>
    value.toString(16).toUpperCase().padStart(digits, '0');

const UnicodeInspector = () => {
    const { l } = useLocalized();
    const [text, setText] = useState('Aé שלום 日 🙂');
    const characters = Array.from(text).slice(0, MAX_CHARACTERS);
    const byteCount = encoder.encode(characters.join('')).length;
    const samples: [string, string][] = [
        [l('Mixed', 'מעורב'), 'Aé שלום 日 🙂'],
        [l('é, two ways', 'é בשתי דרכים'), '\u00e9 e\u0301'],
        [l('Astronaut', 'אסטרונאוטית'), '👩‍🚀'],
        [l('With vowel points', 'עם ניקוד'), 'שָׁלוֹם'],
    ];

    return (
        <Frame
            title={l('From characters to bytes', 'מתווים לבתים')}
            hint={l(
                `Shows the first ${MAX_CHARACTERS} code points, each with its bytes in UTF-8.`,
                `מציג את ${MAX_CHARACTERS} נקודות הקוד הראשונות, כל אחת עם הבתים שלה ב-UTF-8.`
            )}
        >
            <input
                dir="auto"
                maxLength={60}
                aria-label={l('Text to inspect', 'טקסט לבדיקה')}
                className="w-full rounded-lg border border-gray-300 bg-white p-3 dark:border-gray-600 dark:bg-gray-900"
                value={text}
                onChange={(event) => setText(event.target.value)}
            />
            <div className="my-3 flex flex-wrap gap-2">
                {samples.map(([label, sample]) => (
                    <Button key={label} onClick={() => setText(sample)}>
                        <bdi>{label}</bdi>
                    </Button>
                ))}
            </div>
            <div className="mb-4 grid grid-cols-2 gap-2">
                <Stat
                    label={l('Code points', 'נקודות קוד')}
                    value={String(characters.length)}
                />
                <Stat label={l('Bytes', 'בתים')} value={String(byteCount)} />
            </div>
            <div dir="ltr" className="flex flex-wrap gap-2">
                {characters.map((character, i) => (
                    <div
                        key={i}
                        className="rounded-lg border border-gray-200 px-2 py-1 text-center dark:border-gray-600"
                    >
                        <div className="h-8 text-xl">
                            {character === ' ' ? '·' : character}
                        </div>
                        <div className="font-mono text-[10px] text-gray-600 dark:text-gray-400">
                            U+{hex(character.codePointAt(0)!, 4)}
                        </div>
                        <div className="mt-1 flex justify-center gap-0.5">
                            {Array.from(
                                encoder.encode(character),
                                (byte, j) => (
                                    <span
                                        key={j}
                                        className="rounded bg-blue-100 px-1 font-mono text-xs dark:bg-blue-900/60"
                                    >
                                        {hex(byte, 2)}
                                    </span>
                                )
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </Frame>
    );
};

export default UnicodeInspector;
