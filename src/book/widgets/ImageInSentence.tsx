import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Choice, Frame, Stat } from './kit';

const SHOWN = 14;
const WORDS = [
    'What',
    ' is',
    ' the',
    ' dog',
    ' in',
    ' this',
    ' picture',
    ' doing',
    '?',
];

const ImageInSentence = () => {
    const { l } = useLocalized();
    const [count, setCount] = useState(576);
    const [place, setPlace] = useState<'before' | 'after'>('before');
    const total = count + WORDS.length;
    const text = WORDS.map((word) => (
        <span
            key={word}
            className="rounded bg-blue-100 px-1.5 py-1 whitespace-pre text-blue-950 dark:bg-blue-900 dark:text-blue-50"
        >
            {word}
        </span>
    ));
    const image = (
        <>
            {Array.from({ length: SHOWN }, (_, i) => (
                <span
                    key={i}
                    className="rounded bg-amber-200 px-1.5 py-1 text-amber-950 dark:bg-amber-800 dark:text-amber-50"
                >
                    🖼{i + 1}
                </span>
            ))}
            <span className="rounded border border-dashed border-amber-500 px-1.5 py-1">
                … +{count - SHOWN}
            </span>
        </>
    );

    return (
        <Frame
            title={l(
                'What the language model gets to see',
                'מה מודל השפה מקבל'
            )}
            hint={l(
                'Every box is one vector. The model reads them all in one row.',
                'כל תיבה היא וקטור אחד. המודל קורא את כולן בשורה אחת.'
            )}
        >
            <div className="mb-5 space-y-4">
                <div>
                    <p className="mb-1 text-sm font-medium">
                        {l('Vectors for the image', 'וקטורים עבור התמונה')}
                    </p>
                    <Choice
                        label={l('Vectors for the image', 'וקטורים לתמונה')}
                        value={count}
                        onChange={setCount}
                        options={[64, 256, 576, 2304].map((value) => ({
                            value,
                            label: value.toLocaleString('en'),
                        }))}
                    />
                </div>
                <Choice
                    label={l('Place of the image', 'מקום התמונה')}
                    value={place}
                    onChange={setPlace}
                    options={[
                        {
                            value: 'before',
                            label: l('Image first', 'התמונה קודם'),
                        },
                        {
                            value: 'after',
                            label: l('Question first', 'השאלה קודם'),
                        },
                    ]}
                />
            </div>
            <div
                dir="ltr"
                className="mb-5 flex flex-wrap gap-1 font-mono text-sm"
            >
                {place === 'before' ? (
                    <>
                        {image}
                        {text}
                    </>
                ) : (
                    <>
                        {text}
                        {image}
                    </>
                )}
            </div>
            <div className="grid grid-cols-2 gap-3" aria-live="polite">
                <Stat
                    label={l('Tokens in total', 'טוקנים בסך הכול')}
                    value={total.toLocaleString('en')}
                />
                <Stat
                    label={l('Share of the image', 'חלקה של התמונה')}
                    value={percent(count / total, 1)}
                />
            </div>
        </Frame>
    );
};

export default ImageInSentence;
